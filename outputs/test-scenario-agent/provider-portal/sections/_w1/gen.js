// w1 generator: tabs 01 Dashboard, 02 Patient Queue Management, 03 Patient Chart Review, 04 Rejection and Referral
const fs = require('fs');
const path = require('path');
const base = path.resolve(__dirname, '..', '..');
const ex = (n) => require(path.join(base, 'input', `existing-${n}.json`));
const L = (a) => a.map((s, i) => `${i + 1}. ${s}`).join('\n');

function mk(tabExisting) {
  const byId = Object.fromEntries(tabExisting.rows.map((r) => [r[0], r]));
  const rows = [];
  const retired = [];
  const stats = { existing: tabExisting.rows.length, kept: 0, updated: 0, retired: 0, new: 0 };
  const api = {
    div: (s) => rows.push({ section: s }),
    // keep: reuse existing text, set trace fields
    keep: (id, o) => {
      const r = byId[id];
      if (!r) throw new Error('missing ' + id);
      stats.kept++;
      rows.push({
        scenarioId: id, subModule: o.sub || r[1], testType: o.tt || r[2], scenario: r[3], preconditions: r[4],
        testSteps: r[5], testData: r[6], expectedResult: r[7], priority: o.p || r[8], automation: o.auto || r[9],
        userStory: o.us, category: o.cat, technique: o.tech, change: 'kept', note: o.note || '',
      });
    },
    upd: (id, o) => {
      if (!byId[id]) throw new Error('missing ' + id);
      stats.updated++;
      rows.push(full(id, o, 'updated'));
    },
    add: (id, o) => {
      if (byId[id]) throw new Error('reused ' + id);
      stats.new++;
      rows.push(full(id, o, 'new'));
    },
    ret: (id, reason) => {
      if (!byId[id]) throw new Error('missing ' + id);
      stats.retired++;
      retired.push({ id, title: byId[id][3], reason });
    },
    rows, retired, stats,
  };
  return api;
}
function full(id, o, change) {
  return {
    scenarioId: id, subModule: o.sub, testType: o.tt, scenario: o.t, preconditions: o.pre,
    testSteps: L(o.steps), testData: o.data, expectedResult: L(o.exp), priority: o.p, automation: o.auto,
    userStory: o.us, category: o.cat, technique: o.tech, change, note: o.note || '',
  };
}

const PHYS = 'Role: Physician (project-context Test Credentials)';
const SA = 'Role: Super Admin (project-context Test Credentials)';
const STAFF = 'Role: Staff (project-context Test Credentials)';

// ============================ 01 Dashboard ============================
const d = mk(ex('01'));
d.div('Queue KPI Tiles (EPIC-QUEUE-US-001)');
d.upd('TS-DSH-001', { sub: 'Queue Metrics', tt: 'Functional', t: 'Verify that the Visit queue shows the KPI tiles Pending, Flagged, Approved today, Rejected today and Revenue today above the queue tabs',
  pre: 'Physician signed in; visits exist in several dispositions today', steps: ['Sign in as the physician', 'Open the Visit queue', 'Read the tiles above the queue tabs'],
  data: PHYS + '\nVisits: 4 pending (1 yellow-flagged), 2 approved today, 1 rejected today', exp: ['Five tiles are shown above the queue tabs: Pending, Flagged, Approved today, Rejected today, Revenue today', 'Each tile shows a count, and Revenue today shows an amount', 'Tile retention is pending the A11/A22 decision (OQ-w1-01)'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-QUEUE-US-001 · AC-EPIC-QUEUE-US-001.1', cat: 'Positive', tech: 'EP' });
d.upd('TS-DSH-002', { sub: 'Queue Metrics', tt: 'Functional', t: 'Verify that the Pending tile equals the number of visits in the Pending review tab for the signed-in user\'s practice',
  pre: 'Several visits waiting for a decision', steps: ['Read the Pending tile', 'Open the Pending review tab and count the visits (all pages)', 'Compare'],
  data: 'Visits: 7 in Pending review (rows per page 10)', exp: ['The Pending tile shows 7', 'The count matches the Pending review tab for the practice'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-QUEUE-US-001 · AC-EPIC-QUEUE-US-001.1, AC-EPIC-QUEUE-US-001.2', cat: 'Positive', tech: 'EP' });
d.upd('TS-DSH-003', { sub: 'Queue Metrics', tt: 'Functional', t: 'Verify that the Pending and Approved today tiles change after the physician approves a visit',
  pre: 'At least one pending visit with a saved card and a chosen pharmacy', steps: ['Note the Pending and Approved today values', 'Approve one pending visit', 'Return to the Visit queue without reloading', 'Read the tiles again'],
  data: 'Visit: Nora Whitfield, UTI, pending, card saved', exp: ['Pending decreases by 1', 'Approved today increases by 1', 'Revenue today increases by the charged amount'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-QUEUE-US-001 · AC-EPIC-QUEUE-US-001.2, EPIC-QUEUE-US-008 · AC-EPIC-QUEUE-US-008.4', cat: 'Integration', tech: 'ST' });
d.add('TS-DSH-016', { sub: 'Queue Metrics', tt: 'Functional', t: 'Verify that Approved today and Rejected today count only decisions made on the current day',
  pre: 'Decisions exist yesterday at 23:58 and today at 00:01', steps: ['Read Approved today and Rejected today', 'Compare with the decision times in Completed and Declined'],
  data: 'Approvals: 1 at 23:58 yesterday, 1 at 00:01 today; rejections: 1 at 23:59 yesterday', exp: ['Approved today counts 1 (00:01 today only)', 'Rejected today counts 0', 'The time zone defining "today" is TBD (OQ-w1-02)'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-QUEUE-US-001 · AC-EPIC-QUEUE-US-001.2', cat: 'Edge Case', tech: 'BVA' });
d.div('Dashboard Access (EPIC-RPT-US-002)');
d.add('TS-DSH-017', { sub: 'Dashboard Access', tt: 'Functional', t: 'Verify that the Dashboard is a tab in the provider portal navigation alongside Visit queue, Messages, Patients and Configuration',
  pre: 'Super Admin signed in', steps: ['Sign in as Super Admin', 'Read the navigation tabs', 'Open the Dashboard'],
  data: SA, exp: ['Navigation shows Dashboard, Visit queue, Messages, Patients and Configuration', 'The Dashboard opens with its figures'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-RPT-US-002 · AC-EPIC-RPT-US-002.1', cat: 'Positive', tech: 'EP' });
d.upd('TS-DSH-014', { sub: 'Dashboard Access', tt: 'Security', t: 'Verify that a Physician cannot see the Dashboard or its figures, from the navigation or by opening its address directly',
  pre: 'Physician signed in', steps: ['Sign in as the physician', 'Look for the Dashboard tab', 'Open the Dashboard address directly', 'Request the Dashboard data directly (endpoint TBD)'],
  data: PHYS, exp: ['No Dashboard tab is shown', 'The direct address does not show any figure', 'The data request is refused'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-RPT-US-002 · AC-EPIC-RPT-US-002.1', cat: 'Permission', tech: 'DT' });
d.add('TS-DSH-018', { sub: 'Dashboard Access', tt: 'Security', t: 'Verify what a Staff user sees for the Dashboard (permission pending)',
  pre: 'Staff user signed in', steps: ['Sign in as staff', 'Look for the Dashboard tab', 'Open the Dashboard address directly'],
  data: STAFF, exp: ['Result is recorded; the expected access is TBD until Erica\'s permissions write-up (A9) (OQ-w1-03)'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-RPT-US-002 · AC-EPIC-RPT-US-002.1', cat: 'Permission', tech: 'EX' });
d.add('TS-DSH-019', { sub: 'Dashboard Access', tt: 'Security', t: 'Verify that a signed-out user cannot open the Dashboard by its address',
  pre: 'No session', steps: ['Sign out', 'Open the Dashboard address directly'],
  data: 'No session', exp: ['The sign-in page is shown', 'No Dashboard figure is shown'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-RPT-US-002 · AC-EPIC-RPT-US-002.1', cat: 'Security', tech: 'EG' });
d.div('Headline Numbers and Trend (EPIC-RPT-US-002)');
d.upd('TS-DSH-005', { sub: 'Headline Numbers', tt: 'Functional', t: 'Verify that the period can be set to Today, 7 days, 30 days and 90 days and each refreshes every figure, chart and breakdown',
  pre: 'Super Admin on the Dashboard; visits exist across the last 90 days', steps: ['Select Today, then 7 days, then 30 days, then 90 days', 'For each, read the headline KPIs, trend chart and each breakdown'],
  data: SA + '\nVisits spread over the last 90 days', exp: ['All four periods are offered', 'Each choice refreshes every KPI, the trend chart and every breakdown for that period', '"Current" and the time zone are TBD (OQ-w1-04)'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-RPT-US-002 · AC-EPIC-RPT-US-002.2', cat: 'Positive', tech: 'EP' });
d.add('TS-DSH-020', { sub: 'Headline Numbers', tt: 'Functional', t: 'Verify that the trend chart is plotted by hour for Today and by day for 7, 30 and 90 days',
  pre: 'Super Admin on the Dashboard', steps: ['Select Today and read the chart axis', 'Select 7 days, 30 days and 90 days and read the axis'],
  data: SA, exp: ['Today shows hourly points', '7, 30 and 90 days show daily points'],
  p: 'P3', auto: 'Automatable', us: 'EPIC-RPT-US-002 · AC-EPIC-RPT-US-002.2', cat: 'Positive', tech: 'EP' });
d.upd('TS-DSH-004', { sub: 'Headline Numbers', tt: 'Functional', t: 'Verify that the Dashboard shows the headline KPIs Visits submitted, Revenue and Approval rate for the chosen period',
  pre: 'Known visits in the last 7 days', steps: ['Select 7 days', 'Read Visits submitted, Revenue and Approval rate', 'Compare with the visits submitted and charged in that period'],
  data: '7 days: 20 visits submitted, 12 approved and charged $39.99 each', exp: ['Visits submitted shows 20', 'Revenue shows $479.88', 'Approval rate is shown as a percentage (denominator TBD — OQ-w1-05)'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-RPT-US-002 · AC-EPIC-RPT-US-002.3', cat: 'Positive', tech: 'EP' });
d.keep('TS-DSH-008', { us: 'EPIC-RPT-US-002 · AC-EPIC-RPT-US-002.3', cat: 'Integration', tech: 'EG', note: 'Refund netting TBD (OQ-w1-05)' });
d.add('TS-DSH-021', { sub: 'Headline Numbers', tt: 'Functional', t: 'Verify that Visits submitted and Revenue rise after a patient submits a visit and it is approved and charged',
  pre: 'Dashboard on Today; a patient account ready on the Patient Portal', steps: ['Read Visits submitted and Revenue', 'Submit a visit as the patient', 'Approve it as the physician (charge succeeds)', 'Refresh the Dashboard'],
  data: 'Patient: Owen Castillo, sinusitis, card 4242 test card', exp: ['Visits submitted increases by 1 after submission', 'Revenue increases by $39.99 after the charge'],
  p: 'P2', auto: 'Partially Automatable', us: 'EPIC-RPT-US-002 · AC-EPIC-RPT-US-002.3', cat: 'Integration', tech: 'UC' });
d.add('TS-DSH-022', { sub: 'Headline Numbers', tt: 'Functional', t: 'Verify that the Dashboard shows zero values without errors for a period with no visits',
  pre: 'No visits today', steps: ['Select Today', 'Read every KPI, chart and breakdown'],
  data: 'Today: no visits', exp: ['Counts and revenue show 0', 'Approval rate and comparisons show without an error (display for 0/0 TBD — OQ-w1-06)', 'Breakdowns show empty without errors'],
  p: 'P3', auto: 'Automatable', us: 'EPIC-RPT-US-002 · AC-EPIC-RPT-US-002.3, AC-EPIC-RPT-US-002.4', cat: 'Edge Case', tech: 'EG' });
d.upd('TS-DSH-006', { sub: 'Headline Numbers', tt: 'Functional', t: 'Verify that each headline KPI shows its change against the previous period of the same length: percent for counts and amounts, percentage points for approval rate',
  pre: 'Known figures this 7 days and the previous 7 days', steps: ['Select 7 days', 'Read the change shown on each KPI', 'Calculate the expected change'],
  data: 'This 7 days: 20 visits, $479.88, 60% approval; previous 7 days: 16 visits, $399.90, 50% approval', exp: ['Visits submitted shows +25%', 'Revenue shows +20%', 'Approval rate shows +10 percentage points'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-RPT-US-002 · AC-EPIC-RPT-US-002.4', cat: 'Positive', tech: 'EP' });
d.add('TS-DSH-023', { sub: 'Headline Numbers', tt: 'Functional', t: 'Verify the KPI change when the previous period had no visits',
  pre: 'Previous 7 days had no visits; this 7 days has visits', steps: ['Select 7 days', 'Read the change on each KPI'],
  data: 'This 7 days: 5 visits; previous 7 days: 0', exp: ['No error or broken value is shown', 'The display of a change from 0 is TBD (OQ-w1-06)'],
  p: 'P3', auto: 'Automatable', us: 'EPIC-RPT-US-002 · AC-EPIC-RPT-US-002.4', cat: 'Edge Case', tech: 'BVA' });
d.upd('TS-DSH-007', { sub: 'Headline Numbers', tt: 'Functional', t: 'Verify that the trend chart shows "This period" and "Previous period" together and switches to the KPI the user selects',
  pre: 'Super Admin on the Dashboard', steps: ['Select 30 days', 'Read the chart legend', 'Select each headline KPI in turn'],
  data: SA, exp: ['The chart shows two series labelled "This period" and "Previous period"', 'Selecting a KPI switches the chart to that KPI'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-RPT-US-002 · AC-EPIC-RPT-US-002.4', cat: 'Positive', tech: 'EP' });
d.add('TS-DSH-024', { sub: 'Headline Numbers', tt: 'UI', t: 'Verify that the Report layout lists each metric with This period, Previous period, Change and Trend',
  pre: 'Super Admin on the Dashboard', steps: ['Switch to the Report layout', 'Read the columns for each metric'],
  data: SA, exp: ['Each metric row shows This period, Previous period, Change and Trend', 'Which layouts ship is TBD (OQ-w1-07)'],
  p: 'P3', auto: 'Automatable', us: 'EPIC-RPT-US-002 · AC-EPIC-RPT-US-002.4', cat: 'Positive', tech: 'EP' });
d.div('Breakdowns (EPIC-RPT-US-003)');
d.upd('TS-DSH-009', { sub: 'Breakdowns', tt: 'Functional', t: 'Verify that the Dashboard shows each visit outcome with its count and percentage of visits in the period',
  pre: 'Known outcomes in the last 30 days', steps: ['Select 30 days', 'Read Approved, Referred at intake, Referred by physician, Declined and Cancelled', 'Calculate each percentage'],
  data: '30 days: 40 visits — 24 approved, 6 referred at intake, 4 referred by physician, 4 declined, 2 cancelled', exp: ['Counts are 24, 6, 4, 4, 2', 'Percentages are 60%, 15%, 10%, 10%, 5% of visits in the period', 'Extra outcomes from the design are TBD (OQ-w1-08)'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-RPT-US-003 · AC-EPIC-RPT-US-003.1', cat: 'Positive', tech: 'EP' });
d.upd('TS-DSH-010', { sub: 'Breakdowns', tt: 'Functional', t: 'Verify that revenue is broken down by Acute, Chronic medication refill and Work or school note with amount and share, and refunds are shown',
  pre: 'Charged visits of each type and one refund in the period', steps: ['Select 30 days', 'Read revenue by visit type', 'Read the refunds figure'],
  data: '30 days: 10 acute, 3 refill, 2 work note charged; 1 refund of $39.99', exp: ['Each visit type shows its amount and share of revenue', 'Shares add to 100%', 'Refunds for the period are shown (deduction rule TBD — OQ-w1-09)'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-RPT-US-003 · AC-EPIC-RPT-US-003.2', cat: 'Positive', tech: 'EP' });
d.upd('TS-DSH-011', { sub: 'Breakdowns', tt: 'Functional', t: 'Verify that the top conditions are ranked by volume, can be switched to revenue, and each shows visits and approval rate',
  pre: 'Several conditions with different volumes and revenue', steps: ['Read the top conditions list', 'Switch the ranking to revenue', 'Read visits and approval rate for each'],
  data: 'UTI 12 visits, Acne 8, Sinusitis 6 (different approval rates)', exp: ['Default ranking is by visit count, highest first', 'The switch re-ranks by revenue', 'Each condition shows visits and approval rate', 'Number listed TBD (OQ-w1-10)'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-RPT-US-003 · AC-EPIC-RPT-US-003.3', cat: 'Positive', tech: 'EP' });
d.add('TS-DSH-025', { sub: 'Breakdowns', tt: 'Functional', t: 'Verify that visits by state are listed highest first and a switch shows Launch states or Other states',
  pre: 'Visits from several states in the period', steps: ['Read visits by state', 'Switch between Launch states and Other states'],
  data: 'Ohio 9, Texas 6, Florida 3 visits', exp: ['States are listed highest first', 'The switch changes the list between Launch and Other states (Launch list pending A7 — OQ-w1-11)'],
  p: 'P3', auto: 'Automatable', us: 'EPIC-RPT-US-003 · AC-EPIC-RPT-US-003.4', cat: 'Positive', tech: 'EP' });
d.upd('TS-DSH-012', { sub: 'Breakdowns', tt: 'Functional', t: 'Verify that message stats show Patient messages, Auto-sent replies, Sent for physician review and Needing a reply, with the auto-reply share as a percentage',
  pre: 'Known message activity in the period', steps: ['Select 7 days', 'Read the four message figures', 'Calculate the auto-reply share'],
  data: '7 days: 50 patient messages, 30 auto-sent replies, 15 sent for review, 5 needing a reply', exp: ['The four figures are 50, 30, 15, 5', 'The auto-reply share shows 60%'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-RPT-US-003 · AC-EPIC-RPT-US-003.5', cat: 'Positive', tech: 'EP' });
d.add('TS-DSH-026', { sub: 'Breakdowns', tt: 'Functional', t: 'Verify that selecting Open messages on the Dashboard opens the Messages screen',
  pre: 'Super Admin on the Dashboard', steps: ['Select Open messages'],
  data: SA, exp: ['The Messages screen opens'],
  p: 'P3', auto: 'Automatable', us: 'EPIC-RPT-US-003 · AC-EPIC-RPT-US-003.5', cat: 'Positive', tech: 'UC' });
d.upd('TS-DSH-015', { sub: 'Dashboard Access', tt: 'Security', t: 'Verify that the Dashboard breakdowns show only aggregate figures and no patient names or health details',
  pre: 'Super Admin on the Dashboard', steps: ['Read every KPI and breakdown', 'Inspect the Dashboard data response'],
  data: SA, exp: ['Only counts, amounts, percentages, condition names and states are shown', 'No patient name, contact or answer appears on screen or in the response'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-RPT-US-003 · AC-EPIC-RPT-US-003.1, AC-EPIC-RPT-US-003.3, AC-EPIC-RPT-US-003.4, AC-EPIC-RPT-US-003.5', cat: 'Security', tech: 'EG' });
d.ret('TS-DSH-013', 'Duplicate: "readable without a separate report" has no condition beyond TS-DSH-009–012 and TS-DSH-025');

// ============================ 02 Patient Queue Management ============================
const q = mk(ex('02'));
q.div('Pending Review (EPIC-QUEUE-US-002)');
q.keep('TS-QUE-001', { us: 'EPIC-QUEUE-US-002 · AC-EPIC-QUEUE-US-002.1', cat: 'Positive', tech: 'EP', note: 'Flag pinning TBD (OQ-w1-12)' });
q.add('TS-QUE-025', { sub: 'Pending Queue', tt: 'Integration', t: 'Verify that a hard-stopped encounter never appears in the queue',
  pre: 'A visitor is hard-stopped on the website (restricted state)', steps: ['On the website, start a visit in a restricted state and get the stop', 'As the physician, check every queue tab and the Patients list'],
  data: 'Visitor: Caleb Moreno, currently in New York (restricted)', exp: ['The encounter is in no queue tab', 'No patient record appears for it'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-002 · AC-EPIC-QUEUE-US-002.1', cat: 'Integration', tech: 'DT' });
q.add('TS-QUE-026', { sub: 'Pending Queue', tt: 'Integration', t: 'Verify that a visit referred at submit for a red flag is shown under Referral issued with its red flag marker, not in Pending review',
  pre: 'A patient submits an intake with a red-flag answer', steps: ['Submit a red-flag intake as the patient', 'As the physician, open Pending review', 'Open Referral issued'],
  data: 'Patient: Ava Lindqvist, UTI with fever and flank pain (red flag)', exp: ['The visit is not in Pending review', 'It is in Referral issued with a Red flag marker'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-002 · AC-EPIC-QUEUE-US-002.1, EPIC-QUEUE-US-005 · AC-EPIC-QUEUE-US-005.4', cat: 'Integration', tech: 'DT' });
q.upd('TS-QUE-002', { sub: 'Pending Queue', tt: 'Functional', t: 'Verify that each Pending review row shows the visit type Acute, Refill or Work note, including a standalone work-note visit',
  pre: 'One visit of each type pending', steps: ['Open Pending review', 'Read the visit type on each row'],
  data: 'Visits: sinusitis (acute), lisinopril refill, standalone work note', exp: ['Rows show Acute, Refill and Work note', 'The standalone work-note visit shows Work note', 'Note indicator on acute/refill visits TBD (OQ-w1-13)'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-QUEUE-US-002 · AC-EPIC-QUEUE-US-002.2', cat: 'Positive', tech: 'EP' });
q.add('TS-QUE-027', { sub: 'Pending Queue', tt: 'Functional', t: 'Verify that each queue row shows patient name, age and sex, First visit or Returning, condition with summary line, state, submitted time and flag',
  pre: 'A first-visit and a returning patient pending', steps: ['Open Pending review', 'Read each field on both rows'],
  data: 'Nora Whitfield, 34 F, first visit, UTI, Connecticut; Owen Castillo, 41 M, returning, sinusitis, Ohio', exp: ['Each row shows every listed field', 'The summary line shows symptoms, allergies and pharmacy', 'First visit and Returning are correct'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-QUEUE-US-002 · AC-EPIC-QUEUE-US-002.3', cat: 'Positive', tech: 'EP' });
q.add('TS-QUE-028', { sub: 'Pending Queue', tt: 'Functional', t: 'Verify that the queue sorts by Patient, Patient-reported condition, Visit Type, State, Submitted and Flags',
  pre: 'At least 5 pending visits with different values', steps: ['Sort by each column ascending, then descending', 'Read the order each time'],
  data: '5 visits with different names, conditions, types, states, times and flags', exp: ['Each of the 6 columns sorts correctly in both directions'],
  p: 'P3', auto: 'Automatable', us: 'EPIC-QUEUE-US-002 · AC-EPIC-QUEUE-US-002.3', cat: 'Positive', tech: 'EP' });
q.add('TS-QUE-029', { sub: 'Pending Queue', tt: 'Functional', t: 'Verify rows per page 10, 25, 50 and 100 and page navigation at the page-size boundaries',
  pre: 'Exactly 10, then 11, then 26 pending visits', steps: ['Set 10 rows per page with 10 visits and count pages', 'Add one visit (11) and count pages', 'With 26 visits, set 25 then 50 rows per page', 'Move between pages'],
  data: '10 / 11 / 26 pending visits', exp: ['10 visits at 10 per page = 1 page; 11 visits = 2 pages', '26 visits at 25 per page = 2 pages; at 50 per page = 1 page', 'Next and previous page show the right rows; 100 is offered'],
  p: 'P3', auto: 'Automatable', us: 'EPIC-QUEUE-US-002 · AC-EPIC-QUEUE-US-002.3', cat: 'Edge Case', tech: 'BVA' });
q.add('TS-QUE-030', { sub: 'Pending Queue', tt: 'Functional', t: 'Verify that the queue search filters by patient name, condition and visit ID',
  pre: 'Several pending visits', steps: ['Search by a patient name', 'Search by a condition', 'Search by a visit ID', 'Search with a value that matches nothing'],
  data: 'Name "Whitfield", condition "Sinusitis", a known visit ID, "zzzz"', exp: ['Each search shows only matching visits', 'A no-match search shows an empty list without errors (message TBD — OQ-w1-14)'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-QUEUE-US-002 · AC-EPIC-QUEUE-US-002.3', cat: 'Positive', tech: 'EP' });
q.add('TS-QUE-031', { sub: 'Pending Queue', tt: 'Security', t: 'Verify that script or SQL-like text typed in the queue and patient searches is treated as plain text',
  pre: 'Physician on the Visit queue', steps: ['Type script text in the queue search', 'Type SQL-like text', 'Repeat in the header patient search'],
  data: '<script>alert(1)</script>; \' OR 1=1 --', exp: ['No script runs', 'No unrelated or extra records are returned', 'The page shows a normal no-match result'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-QUEUE-US-002 · AC-EPIC-QUEUE-US-002.3, EPIC-QUEUE-US-003 · AC-EPIC-QUEUE-US-003.2', cat: 'Security', tech: 'EG' });
q.upd('TS-QUE-004', { sub: 'Pending Queue', tt: 'Functional', t: 'Verify that the Pending review tab with no waiting visits shows an empty list without errors',
  pre: 'No visits waiting for a decision', steps: ['Open Pending review'],
  data: 'Pending review: 0 visits', exp: ['An empty list is shown with no error', 'Empty-state wording TBD (OQ-w1-14)'],
  p: 'P3', auto: 'Automatable', us: 'EPIC-QUEUE-US-002 · AC-EPIC-QUEUE-US-002.1', cat: 'Edge Case', tech: 'BVA' });
q.div('Patients List and Search (EPIC-QUEUE-US-003)');
q.upd('TS-QUE-005', { sub: 'Patient Search', tt: 'Functional', t: 'Verify that the Patients tab lists every patient with name, age and sex, email and phone, date of birth, state, latest visit and status',
  pre: 'Patients with and without active visits exist', steps: ['Open the Patients tab', 'Read the columns on each row'],
  data: '3 patients: one pending, one completed, one referred', exp: ['Every patient is listed', 'Each row shows the listed fields, with latest visit condition, date and number of earlier visits'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-QUEUE-US-003 · AC-EPIC-QUEUE-US-003.1', cat: 'Positive', tech: 'EP' });
q.add('TS-QUE-032', { sub: 'Patient Search', tt: 'Functional', t: 'Verify that the Patients list sorts by Patient, Date of birth, State, Latest visit and Status and pages at 10, 25, 50 and 100 rows',
  pre: 'At least 11 patients', steps: ['Sort by each column both ways', 'Set 10 rows per page and move to page 2', 'Set 25, 50 and 100'],
  data: '11 patients with different values', exp: ['Each column sorts correctly', '11 patients at 10 per page = 2 pages', 'All page sizes are offered'],
  p: 'P3', auto: 'Automatable', us: 'EPIC-QUEUE-US-003 · AC-EPIC-QUEUE-US-003.1', cat: 'Edge Case', tech: 'BVA' });
q.keep('TS-QUE-006', { us: 'EPIC-QUEUE-US-003 · AC-EPIC-QUEUE-US-003.2', cat: 'Positive', tech: 'EP', note: 'Partial match and DOB format TBD (OQ-w1-15)' });
q.add('TS-QUE-033', { sub: 'Patient Search', tt: 'Functional', t: 'Verify that the header "Search patients" control (⌘K) is on every provider page and searches by name, date of birth, email and phone',
  pre: 'Physician signed in', steps: ['Open Visit queue, a case, Messages and Patients', 'On each, press ⌘K', 'Search by each field'],
  data: 'Patient: Nora Whitfield, DOB 1991-03-08, nora.whitfield@example.com, (860) 555-0137', exp: ['The control is on every page and opens with ⌘K', 'Each field finds the patient'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-QUEUE-US-003 · AC-EPIC-QUEUE-US-003.2', cat: 'Positive', tech: 'EP' });
q.add('TS-QUE-034', { sub: 'Patient Search', tt: 'Functional', t: 'Verify that patient search returns a patient who has no visit in the active queue',
  pre: 'A patient whose only visit is completed', steps: ['Search for the patient by name'],
  data: 'Patient: Owen Castillo, last visit completed 2026-10-20', exp: ['The patient is returned'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-QUEUE-US-003 · AC-EPIC-QUEUE-US-003.2', cat: 'Positive', tech: 'EP' });
q.keep('TS-QUE-007', { us: 'EPIC-QUEUE-US-003 · AC-EPIC-QUEUE-US-003.2', cat: 'Negative', tech: 'EP', note: 'Message text TBD (OQ-w1-14)' });
q.upd('TS-QUE-008', { sub: 'Patient Search', tt: 'Functional', t: 'Verify that selecting a patient in the Patients list opens that patient\'s latest case',
  pre: 'A patient with two visits', steps: ['Open Patients', 'Select the patient'],
  data: 'Patient: Owen Castillo, visits 2026-09-02 and 2026-10-20', exp: ['The 2026-10-20 case opens', 'Opening an earlier visit is TBD (OQ-w1-16)'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-QUEUE-US-003 · AC-EPIC-QUEUE-US-003.3', cat: 'Positive', tech: 'EP' });
q.add('TS-QUE-035', { sub: 'Patient Search', tt: 'Security', t: 'Verify that Super Admin and Physician users can view the Patients list, search and open cases',
  pre: 'Super Admin and Physician accounts', steps: ['As each role, open Patients', 'Search a patient', 'Open the case'],
  data: SA + '; ' + PHYS, exp: ['Both roles can list, search and open the case'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-QUEUE-US-003 · AC-EPIC-QUEUE-US-003.4', cat: 'Permission', tech: 'DT' });
q.upd('TS-QUE-009', { sub: 'Patient Search', tt: 'Security', t: 'Verify that Staff can view the Patients list and search, and record what Staff sees on opening a case',
  pre: 'Staff account; a patient with a completed questionnaire', steps: ['Sign in as staff', 'Open Patients and search the patient', 'Open the case and note which tabs and fields are visible', 'Try opening the Intake Form tab address directly'],
  data: STAFF + '\nPatient: Nora Whitfield', exp: ['Staff can list and search patients', 'What Staff sees in the case (including questionnaire answers) is TBD until A9 (OQ-w1-17)'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-003 · AC-EPIC-QUEUE-US-003.4', cat: 'Permission', tech: 'DT' });
q.add('TS-QUE-036', { sub: 'Patient Search', tt: 'Security', t: 'Verify that a signed-out user cannot open the Visit queue, Patients list or a case by address',
  pre: 'No session', steps: ['Sign out', 'Open the Visit queue, Patients and a case address directly', 'Request patient search directly (endpoint TBD)'],
  data: 'No session', exp: ['Each page sends the user to sign-in', 'No patient data is returned'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-QUEUE-US-003 · AC-EPIC-QUEUE-US-003.4, EPIC-QUEUE-US-002 · AC-EPIC-QUEUE-US-002.1', cat: 'Security', tech: 'EG' });
q.ret('TS-QUE-010', 'No source describes more than one organisation; single-practice scope (multi-tenant isolation unsupported by AC)');
q.div('Urgency Indicators (EPIC-QUEUE-US-005)');
q.upd('TS-QUE-011', { sub: 'Urgency Indicators', tt: 'UI', t: 'Verify that red-flagged cases are red, yellow-flagged cases yellow, green cases unhighlighted, and each row shows its flag marker',
  pre: 'A yellow-flagged and a green case in Pending review; a red-flagged case in Referral issued', steps: ['Open Pending review and read highlighting and markers', 'Open Referral issued and read the red-flagged row'],
  data: 'Yellow: UTI with recurrent symptoms; green: acne; red: UTI with flank pain', exp: ['Yellow case has yellow highlighting and a Yellow flag marker', 'Green case has no highlighting and a Green flag marker', 'Red case has red highlighting and a Red flag marker'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-QUEUE-US-005 · AC-EPIC-QUEUE-US-005.1', cat: 'Positive', tech: 'EP' });
q.keep('TS-QUE-012', { us: 'EPIC-QUEUE-US-005 · AC-EPIC-QUEUE-US-005.2', cat: 'Positive', tech: 'EP', note: 'Row display of several flags TBD (OQ-w1-18)' });
q.keep('TS-QUE-013', { us: 'EPIC-QUEUE-US-005 · AC-EPIC-QUEUE-US-005.2', cat: 'Positive', tech: 'DT' });
q.upd('TS-QUE-014', { sub: 'Urgency Indicators', tt: 'Functional', t: 'Verify that sorting the queue by Flags groups red- and yellow-flagged cases together',
  pre: 'Mixed green and yellow cases in Pending review', steps: ['Sort by Flags', 'Read the order'],
  data: '2 yellow, 3 green cases', exp: ['Yellow-flagged cases are grouped together, ahead of green when sorted by severity'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-QUEUE-US-005 · AC-EPIC-QUEUE-US-005.3', cat: 'Positive', tech: 'EP' });
q.div('Queue Tabs (EPIC-QUEUE-US-006)');
q.upd('TS-QUE-015', { sub: 'Queue Tabs', tt: 'Functional', t: 'Verify that the Visit queue has the tabs Pending review, Awaiting clarification, Referral issued, Declined, Completed and Refunds',
  pre: 'Physician signed in', steps: ['Open the Visit queue', 'Read the tab names'],
  data: PHYS, exp: ['The six tabs are shown with these names'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-QUEUE-US-006 · AC-EPIC-QUEUE-US-006.1', cat: 'Positive', tech: 'EP' });
q.keep('TS-QUE-016', { us: 'EPIC-QUEUE-US-006 · AC-EPIC-QUEUE-US-006.1', cat: 'Positive', tech: 'EP' });
q.keep('TS-QUE-017', { us: 'EPIC-QUEUE-US-006 · AC-EPIC-QUEUE-US-006.1', cat: 'Positive', tech: 'ST' });
q.keep('TS-QUE-003', { us: 'EPIC-QUEUE-US-002 · AC-EPIC-QUEUE-US-002.1, EPIC-QUEUE-US-006 · AC-EPIC-QUEUE-US-006.1, EPIC-QUEUE-US-008 · AC-EPIC-QUEUE-US-008.4', cat: 'Positive', tech: 'ST' });
q.add('TS-QUE-037', { sub: 'Queue Tabs', tt: 'Functional', t: 'Verify the valid disposition transitions between queue tabs',
  pre: 'Five pending visits', steps: ['Approve one, decline one, refer one and send a clarification on two', 'Let one clarification be answered and one expire (72 h)', 'Read which tab each visit is in after each step'],
  data: '5 pending visits (synthetic patients)', exp: ['Pending review → Completed on approval', 'Pending review → Declined on decline; → Referral issued on referral', 'Pending review → Awaiting clarification on request; an answered request shows "Clarification received"', 'Awaiting clarification → closed "Closed – No Patient Response" on expiry (tab TBD — OQ-w1-19)'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-006 · AC-EPIC-QUEUE-US-006.1, AC-EPIC-QUEUE-US-006.2, EPIC-QUEUE-US-007 · AC-EPIC-QUEUE-US-007.2', cat: 'Positive', tech: 'ST' });
q.add('TS-QUE-038', { sub: 'Queue Tabs', tt: 'Functional', t: 'Verify that a decided visit cannot be decided again from Completed, Declined or Referral issued',
  pre: 'One visit in each of Completed, Declined and Referral issued', steps: ['Open each visit', 'Look for Approve, Decline, Refer and Clarify actions', 'Send a decision request directly for each (endpoint TBD)'],
  data: '3 decided visits', exp: ['No decision action is offered', 'A direct decision request is refused and the visit stays in its tab', 'Reopen under the pending override is TBD (OQ-w1-20)'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-006 · AC-EPIC-QUEUE-US-006.1, EPIC-DEC-US-004 · AC-EPIC-DEC-US-004.3', cat: 'Negative', tech: 'ST' });
q.add('TS-QUE-039', { sub: 'Queue Tabs', tt: 'Functional', t: 'Verify that each Awaiting clarification row shows the time left before expiry and the question sent',
  pre: 'A clarification request sent 10 hours ago', steps: ['Open Awaiting clarification', 'Read the row'],
  data: 'Question: "Have you had a fever above 100.4°F in the last 48 hours?"', exp: ['The row shows about 62 hours left', 'The row shows the question sent'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-QUEUE-US-006 · AC-EPIC-QUEUE-US-006.2', cat: 'Positive', tech: 'EP' });
q.add('TS-QUE-040', { sub: 'Queue Tabs', tt: 'Functional', t: 'Verify the 72-hour clarification expiry at 71:59, 72:00 and 72:01 with no prescription and no charge',
  pre: 'Three unanswered requests sent 71:59, 72:00 and 72:01 ago (clock control)', steps: ['Read each visit\'s status and tab', 'Check payment and prescription for each'],
  data: '3 visits with card saved', exp: ['71:59 — still Awaiting clarification', '72:00 and 72:01 — closed as "Closed – No Patient Response"', 'No prescription and no charge on the closed visits'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-006 · AC-EPIC-QUEUE-US-006.2', cat: 'Edge Case', tech: 'BVA' });
q.add('TS-QUE-041', { sub: 'Queue Tabs', tt: 'Functional', t: 'Verify that Referral issued rows show decision time and level of care, with intake referrals marked "Screened at intake"',
  pre: 'One intake referral and one physician referral', steps: ['Open Referral issued', 'Read both rows'],
  data: 'Intake referral: Ava Lindqvist (Emergency); physician referral: Owen Castillo (Urgent Care)', exp: ['Both rows show decision time and level of care', 'Only the intake referral shows "Screened at intake"'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-QUEUE-US-006 · AC-EPIC-QUEUE-US-006.3', cat: 'Positive', tech: 'EP' });
q.add('TS-QUE-042', { sub: 'Queue Tabs', tt: 'Functional', t: 'Verify that Declined rows show the decision time and the reason',
  pre: 'A declined visit', steps: ['Open Declined', 'Read the row'],
  data: 'Declined: Maya Thornton, acne, reason "Outside scope of telemedicine"', exp: ['The row shows decision time and reason'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-QUEUE-US-006 · AC-EPIC-QUEUE-US-006.3', cat: 'Positive', tech: 'EP' });
q.add('TS-QUE-043', { sub: 'Queue Tabs', tt: 'Integration', t: 'Verify that visits in Referral issued and Declined were not charged',
  pre: 'Referred and declined visits with saved cards', steps: ['Open each visit', 'Check the payment state and the payment records'],
  data: '2 visits, card saved, one referred, one declined', exp: ['No charge exists for either visit'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-006 · AC-EPIC-QUEUE-US-006.3', cat: 'Integration', tech: 'DT' });
q.add('TS-QUE-044', { sub: 'Queue Tabs', tt: 'Functional', t: 'Verify that Completed rows show decision time, outcome and prescription status, and a failed payment shows "Payment failed · Waiting for approval"',
  pre: 'One approved visit received by pharmacy; one approved visit whose card was declined', steps: ['Open Completed', 'Read both rows'],
  data: 'Visit A: $39.99 charged, received by pharmacy; visit B: card declined (test card)', exp: ['Visit A shows decision time, outcome and "$39.99 charged" / "Received by pharmacy"', 'Visit B shows "Payment failed · Waiting for approval"'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-006 · AC-EPIC-QUEUE-US-006.4', cat: 'Positive', tech: 'EP' });
q.upd('TS-QUE-018', { sub: 'Queue Tabs', tt: 'Functional', t: 'Verify that the Refunds tab lists refund requests with request ID, patient, visit, amount charged, reason, time and status',
  pre: 'A patient has requested a refund', steps: ['Open the Refunds tab', 'Read the row'],
  data: 'Refund request: Owen Castillo, $39.99, reason "Medication not available at pharmacy"', exp: ['The row shows every listed field', 'Who sees the tab and filter set TBD (OQ-w1-21)'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-QUEUE-US-006 · AC-EPIC-QUEUE-US-006.5', cat: 'Positive', tech: 'EP' });
q.div('Visit Status and Badges (EPIC-QUEUE-US-007)');
q.upd('TS-QUE-019', { sub: 'Visit Status', tt: 'Functional', t: 'Verify that a visit\'s current status is shown in the queue, on its case and in the Patients list, and changes as soon as an action changes it',
  pre: 'A pending visit', steps: ['Read the status in the queue, the case and Patients', 'Send a clarification request', 'Read the status in all three places'],
  data: 'Visit: Nora Whitfield, UTI', exp: ['All three places show the same status', 'After the request all three show "Clarification requested" without reload', 'Final status list TBD (OQ-w1-22)'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-QUEUE-US-007 · AC-EPIC-QUEUE-US-007.1', cat: 'Positive', tech: 'ST' });
q.ret('TS-QUE-020', 'Merged into TS-QUE-019 (same check: status consistent across queue, case and Patients list)');
q.add('TS-QUE-045', { sub: 'Visit Status', tt: 'Integration', t: 'Verify that a visit whose patient answered a clarification shows "Clarification received", and the badge opens the questions and answers with the reply time',
  pre: 'A clarification request answered by the patient', steps: ['Answer the request on the Patient Portal', 'As the physician, find the visit badge', 'Open the badge'],
  data: 'Answer: "No fever, symptoms started 2 days ago"', exp: ['The visit shows "Clarification received"', 'The badge shows each question, answer and reply time'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-007 · AC-EPIC-QUEUE-US-007.2', cat: 'Integration', tech: 'UC' });
q.add('TS-QUE-046', { sub: 'Visit Status', tt: 'Integration', t: 'Verify that a visit whose patient updated their card after a failed payment shows "Card details updated" with the card and amount',
  pre: 'A visit with a failed payment', steps: ['Update the card on the Patient Portal', 'As the physician, read the visit badge'],
  data: 'New card ending 4444; amount $39.99', exp: ['The visit shows "Card details updated" with card ending 4444 and $39.99'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-007 · AC-EPIC-QUEUE-US-007.2', cat: 'Integration', tech: 'UC' });
q.add('TS-QUE-047', { sub: 'Visit Status', tt: 'Integration', t: 'Verify that a visit where the patient reported an emergency shows an "Emergency reported" badge with the time',
  pre: 'A patient reports an emergency in the intake', steps: ['Report the emergency on the Patient Portal', 'As the physician, read the visit badge'],
  data: 'Emergency reported at 14:32', exp: ['The visit shows "Emergency reported" with 14:32'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-007 · AC-EPIC-QUEUE-US-007.2', cat: 'Integration', tech: 'UC' });
q.add('TS-QUE-048', { sub: 'Visit Status', tt: 'Functional', t: 'Explore two physicians opening and deciding the same case at the same time',
  pre: 'Two physician accounts; one pending visit', steps: ['Open the same case in both sessions', 'Note whether either shows "in review"', 'Approve in one session and decline in the other at the same time'],
  data: 'Two physician accounts; visit: Owen Castillo', exp: ['Observed behaviour is recorded', 'Only one decision should take effect; the expected rule is TBD (OQ-w1-23)'],
  p: 'P1', auto: 'Manual', us: 'EPIC-QUEUE-US-007 · AC-EPIC-QUEUE-US-007.2', cat: 'Edge Case', tech: 'EX' });
q.div('Decision Confirmation and Next Case (EPIC-QUEUE-US-008)');
q.upd('TS-QUE-021', { sub: 'Decision Confirmation', tt: 'Functional', t: 'Verify that after "Approve & transmit prescription" each step is shown as it happens, from card charged to patient notified',
  pre: 'A pending visit with saved card and chosen pharmacy', steps: ['Approve & transmit prescription', 'Read the confirmation steps in order'],
  data: 'Visit: Nora Whitfield, nitrofurantoin, Riverside Pharmacy, card 4242', exp: ['Shown in order: card charged ($39.99), prescription queued, sent to Riverside Pharmacy, received by pharmacy, chart note signed and locked, after-visit summary generated, patient notified by text (no health details)'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-008 · AC-EPIC-QUEUE-US-008.1', cat: 'Positive', tech: 'UC' });
q.add('TS-QUE-049', { sub: 'Decision Confirmation', tt: 'Integration', t: 'Verify that the card is charged before the prescription is sent',
  pre: 'A pending visit with saved card', steps: ['Approve & transmit prescription', 'Compare the charge time and the send time in the payment record and prescription record'],
  data: 'Card 4242 (test)', exp: ['The charge time is earlier than the prescription send time'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-008 · AC-EPIC-QUEUE-US-008.1', cat: 'Integration', tech: 'ST' });
q.upd('TS-QUE-024', { sub: 'Decision Confirmation', tt: 'Functional', t: 'Verify that when the payment fails the confirmation shows the prescription was not sent and the patient is alerted to update their payment method',
  pre: 'A pending visit whose saved card will be declined', steps: ['Approve & transmit prescription', 'Read the confirmation', 'Check the prescription record and the patient\'s alert'],
  data: 'Card: declining test card 4000 0000 0000 0002', exp: ['The confirmation states the prescription was not sent', 'No prescription is transmitted', 'The patient is alerted to update their payment method', 'Exact failure text TBD (OQ-w1-24)'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-008 · AC-EPIC-QUEUE-US-008.1', cat: 'Negative', tech: 'DT' });
q.add('TS-QUE-050', { sub: 'Decision Confirmation', tt: 'Security', t: 'Verify that the approval text message to the patient contains no health details',
  pre: 'Patient consented to SMS; a pending visit', steps: ['Approve & transmit prescription', 'Read the SMS received by the patient'],
  data: 'Patient mobile (614) 555-0142 (test number)', exp: ['The SMS contains no condition, medication or answer'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-008 · AC-EPIC-QUEUE-US-008.1', cat: 'Security', tech: 'EG' });
q.add('TS-QUE-051', { sub: 'Decision Confirmation', tt: 'Functional', t: 'Verify the confirmations after a rejection, a referral and a clarification request',
  pre: 'Three pending visits', steps: ['Reject one and read the confirmation', 'Refer one and read the confirmation', 'Send a clarification on one and read the confirmation'],
  data: '3 pending visits', exp: ['Rejection: "Visit rejected. Patient notified without health details." and "No charge was made."', 'Referral: "Patient referred for in-person care." and "No charge was made."', 'Clarification: "Question sent to the patient." and "Expires in about 72 hours. No charge if it expires."'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-QUEUE-US-008 · AC-EPIC-QUEUE-US-008.2', cat: 'Positive', tech: 'DT' });
q.upd('TS-QUE-022', { sub: 'Decision Confirmation', tt: 'Functional', t: 'Verify that after a decision the physician can choose Back to queue or Next case, and Next case opens the next visit directly',
  pre: 'At least two pending visits', steps: ['Decide the first visit', 'Choose Next case', 'Decide it and choose Back to queue'],
  data: '2 pending visits', exp: ['Next case opens another visit without showing the queue', 'Back to queue returns to the Visit queue', 'Which visit is "next" TBD (OQ-w1-25)'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-QUEUE-US-008 · AC-EPIC-QUEUE-US-008.3', cat: 'Positive', tech: 'UC' });
q.upd('TS-QUE-023', { sub: 'Decision Confirmation', tt: 'Integration', t: 'Verify that the queue updates without a page reload when a visit is submitted or decided',
  pre: 'Physician on Pending review in one session', steps: ['Submit a visit as a patient in another session', 'Watch Pending review without reloading', 'Decide a visit in a second physician session and watch again'],
  data: 'Patient: Grace Huang, acne', exp: ['The new visit appears without reload', 'The decided visit leaves Pending review and appears in its new tab', 'Refresh interval TBD (OQ-w1-26)'],
  p: 'P2', auto: 'Partially Automatable', us: 'EPIC-QUEUE-US-008 · AC-EPIC-QUEUE-US-008.4', cat: 'Integration', tech: 'ST' });
q.add('TS-QUE-052', { sub: 'Decision Confirmation', tt: 'Functional', t: 'Verify that double-clicking "Approve & transmit prescription" charges once and sends one prescription',
  pre: 'A pending visit with saved card', steps: ['Double-click Approve & transmit prescription', 'Check payments and prescriptions for the visit'],
  data: 'Card 4242 (test)', exp: ['Exactly one charge of $39.99', 'Exactly one prescription sent'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-QUEUE-US-008 · AC-EPIC-QUEUE-US-008.1', cat: 'Edge Case', tech: 'EG' });

// ============================ 03 Patient Chart Review ============================
const c = mk(ex('03'));
c.div('Case Header (EPIC-CASE-US-001)');
c.upd('TS-CHT-001', { sub: 'Case Header', tt: 'Functional', t: 'Verify that the case header shows case ID, patient name and initials, First visit or Returning, date of birth, age, sex and city with state',
  pre: 'A pending visit', steps: ['Open the case', 'Read the header'],
  data: 'Patient: Nora Whitfield, DOB 1991-03-08, F, Hartford CT, first visit', exp: ['Header shows case ID, Nora Whitfield, NW, First visit, 1991-03-08, age, F, Hartford, CT'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-001 · AC-EPIC-CASE-US-001.1', cat: 'Positive', tech: 'EP' });
c.upd('TS-CHT-002', { sub: 'Case Header', tt: 'UI', t: 'Verify that the case header is shown on every tab of the case',
  pre: 'A case open', steps: ['Open each case tab (Intake Form, Photos, Visit History and others)', 'Read the header on each'],
  data: 'Any pending case', exp: ['The same header is shown on every tab'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-CASE-US-001 · AC-EPIC-CASE-US-001.1', cat: 'Positive', tech: 'EP' });
c.upd('TS-CHT-003', { sub: 'Case Header', tt: 'Functional', t: 'Verify that the header shows "ID verified" only when both the government ID and the selfie are verified, otherwise "ID pending verification"',
  pre: 'Three patients: both verified; ID only; neither', steps: ['Open each case', 'Read the identity state'],
  data: 'A: ID + selfie verified; B: ID verified, selfie pending; C: neither', exp: ['A shows "ID verified"', 'B and C show "ID pending verification"'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-CASE-US-001 · AC-EPIC-CASE-US-001.2', cat: 'Positive', tech: 'DT' });
c.add('TS-CHT-031', { sub: 'Case Header', tt: 'Functional', t: 'Verify that the header shows the state declared for this visit with its eligibility, not the home-address state',
  pre: 'Patient whose home address is in New Jersey and who declared Connecticut for this visit', steps: ['Open the case', 'Read the state chip'],
  data: 'Home: Newark NJ; current state at visit: CT', exp: ['Header shows "CT — Eligible"', 'New Jersey is not shown as the visit state'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-001 · AC-EPIC-CASE-US-001.3', cat: 'Positive', tech: 'EP' });
c.add('TS-CHT-032', { sub: 'Case Header', tt: 'Functional', t: 'Verify that the header shows the visit ID and one chip per known drug allergy, and none when no allergy is reported',
  pre: 'One patient with two allergies, one with none', steps: ['Open each case', 'Read the visit ID and allergy chips'],
  data: 'Allergies: Penicillin, Sulfa drugs; second patient: none', exp: ['Visit ID shown', 'Two chips: Penicillin, Sulfa drugs', 'No chip for the patient with no allergies'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-001 · AC-EPIC-CASE-US-001.4', cat: 'Positive', tech: 'BVA' });
c.add('TS-CHT-033', { sub: 'Case Header', tt: 'Integration', t: 'Verify that the header shows "Emergency reported" with the time when the patient reported an emergency',
  pre: 'Patient reported an emergency during intake', steps: ['Open the case', 'Read the header'],
  data: 'Emergency reported at 09:15', exp: ['Header shows "Emergency reported" with 09:15', 'Time in queue display TBD (OQ-w1-27)'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-CASE-US-001 · AC-EPIC-CASE-US-001.4', cat: 'Integration', tech: 'UC' });
c.add('TS-CHT-034', { sub: 'Case Access', tt: 'Functional', t: 'Verify that opening a case address with a visit ID that does not exist shows no patient data',
  pre: 'Physician signed in', steps: ['Open a case address with an unknown visit ID'],
  data: 'Visit ID: 99999999', exp: ['A not-found result is shown', 'No patient data from another visit is shown'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-CASE-US-001 · AC-EPIC-CASE-US-001.4', cat: 'Negative', tech: 'EG' });
c.div('Facesheet (EPIC-CASE-US-002)');
c.upd('TS-CHT-004', { sub: 'Facesheet', tt: 'Functional', t: 'Verify that the facesheet overview shows name, date of birth, age, sex, address, phone, email and preferred pharmacy',
  pre: 'A returning patient', steps: ['Open the patient\'s facesheet (location TBD — OQ-w1-28)', 'Read the overview'],
  data: 'Patient: Owen Castillo, DOB 1984-11-22, 2148 Linden Ave Columbus OH, (614) 555-0199, owen.castillo@example.com, Riverside Pharmacy', exp: ['Each overview field is shown and matches the patient record'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-002 · AC-EPIC-CASE-US-002.1', cat: 'Positive', tech: 'EP' });
c.upd('TS-CHT-005', { sub: 'Facesheet', tt: 'Functional', t: 'Verify that the facesheet lists the patient\'s visits, the medications prescribed via Ecura, and message history with date, type, subject and resolution',
  pre: 'Patient with 2 visits, 1 prescription and 2 message threads', steps: ['Open the facesheet', 'Read visits, medications and messages'],
  data: 'Owen Castillo: sinusitis 2026-09-02 (amoxicillin), acne 2026-10-20; 2 threads', exp: ['Both visits are listed', 'Amoxicillin is listed as prescribed via Ecura', 'Each message shows date, type, subject and resolution', 'Payments view TBD (OQ-w1-29)'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-002 · AC-EPIC-CASE-US-002.2', cat: 'Positive', tech: 'EP' });
c.upd('TS-CHT-006', { sub: 'Facesheet', tt: 'Security', t: 'Verify that a Staff user can see the patient information needed to act for the patient, and record whether questionnaire answers are visible',
  pre: 'Staff account; patient with a completed questionnaire', steps: ['Sign in as staff', 'Open the patient', 'Read contact and pharmacy details', 'Look for the questionnaire answers, including by direct address'],
  data: STAFF + '\nPatient: Owen Castillo', exp: ['Staff sees contact and pharmacy details needed to contact the pharmacy', 'Whether answers are hidden from Staff is TBD until A9 (OQ-w1-17)'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-CASE-US-002 · AC-EPIC-CASE-US-002.4', cat: 'Permission', tech: 'DT' });
c.div('Intake Answers (EPIC-CASE-US-003)');
c.keep('TS-CHT-007', { us: 'EPIC-CASE-US-003 · AC-EPIC-CASE-US-003.1', cat: 'Positive', tech: 'EP' });
c.add('TS-CHT-035', { sub: 'Intake Answers', tt: 'Integration', t: 'Verify that intake answers are shown exactly as submitted and do not change when the patient later updates their profile',
  pre: 'A submitted visit; the patient then edits allergies in their profile', steps: ['Read an answer on the Intake Form tab', 'Update the patient\'s allergies on the Patient Portal', 'Reopen the case and read the same answer'],
  data: 'Submitted answer: "No known drug allergies"; profile later: Penicillin', exp: ['The Intake Form still shows "No known drug allergies"'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-CASE-US-003 · AC-EPIC-CASE-US-003.1', cat: 'Integration', tech: 'EG' });
c.add('TS-CHT-036', { sub: 'Intake Answers', tt: 'Functional', t: 'Verify that answers are grouped under Chief complaint & symptoms, Medical history & safety, Medication & pharmacy, and Identity & consents',
  pre: 'A submitted visit', steps: ['Open the Intake Form tab', 'Read the group headings and which answers sit under each'],
  data: 'UTI visit', exp: ['The four groups are shown', 'Each answer sits under its group'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-CASE-US-003 · AC-EPIC-CASE-US-003.2', cat: 'Positive', tech: 'EP' });
c.add('TS-CHT-037', { sub: 'Intake Answers', tt: 'Functional', t: 'Verify that each answer shows its status chip Cleared, Eligible, Red flag or Yellow flag',
  pre: 'A visit with answers of each status', steps: ['Open the Intake Form tab', 'Read the chip on each answer'],
  data: 'Answers: cleared symptom, eligible state, yellow (recurrent UTI), red (flank pain) on a triage-referred visit', exp: ['Each answer shows the matching chip; all four chip values appear'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-003 · AC-EPIC-CASE-US-003.2', cat: 'Positive', tech: 'EP' });
c.add('TS-CHT-038', { sub: 'Intake Answers', tt: 'Integration', t: 'Verify that "View clarification" shows each clarification question and answer with the reply time',
  pre: 'A clarification answered by the patient', steps: ['Open the Intake Form tab', 'Select View clarification'],
  data: 'Q: "How many days have you had symptoms?" A: "3 days"', exp: ['Each question and answer is shown with the reply time', 'Staff visibility of this tab TBD (OQ-w1-17)'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-CASE-US-003 · AC-EPIC-CASE-US-003.3', cat: 'Integration', tech: 'UC' });
c.ret('TS-CHT-008', 'Unsupported: no AC states skipped/unanswered questions; AC-EPIC-CASE-US-003.1 shows every answered question');
c.div('Medication History and Allergies (EPIC-CASE-US-004)');
c.keep('TS-CHT-009', { us: 'EPIC-CASE-US-004 · AC-EPIC-CASE-US-004.1, AC-EPIC-CASE-US-004.2', cat: 'Positive', tech: 'EP' });
c.upd('TS-CHT-010', { sub: 'Medical History', tt: 'Functional', t: 'Verify that a patient with no reported allergies shows "No known drug allergies" and no current medications shows "No current medications"',
  pre: 'Patient reported no allergies and no medications', steps: ['Open the case', 'Read Medical history & safety and the medications'],
  data: 'Patient: Grace Huang, no allergies, no medications', exp: ['"No known drug allergies" is shown', '"No current medications" is shown'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-004 · AC-EPIC-CASE-US-004.1, AC-EPIC-CASE-US-004.2', cat: 'Edge Case', tech: 'BVA' });
c.add('TS-CHT-039', { sub: 'Medical History', tt: 'Functional', t: 'Verify that a refill visit shows the current medication with its dose and frequency',
  pre: 'A refill visit', steps: ['Open the case', 'Read the current medication'],
  data: 'Lisinopril 10 mg, once daily', exp: ['The case shows Lisinopril 10 mg once daily'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-004 · AC-EPIC-CASE-US-004.2', cat: 'Positive', tech: 'EP' });
c.upd('TS-CHT-011', { sub: 'Medical History', tt: 'Functional', t: 'Verify that the Visit History tab shows the allergy and medication record and the medications prescribed via Ecura',
  pre: 'A returning patient with an earlier Ecura prescription', steps: ['Open the Visit History tab', 'Read the allergy and medication record'],
  data: 'Earlier: amoxicillin via Ecura; allergy Penicillin reported on this visit', exp: ['The record and Ecura prescriptions are shown', 'Carry-forward from earlier visits TBD (OQ-w1-30)'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-CASE-US-004 · AC-EPIC-CASE-US-004.2', cat: 'Positive', tech: 'EP' });
c.div('Visit History (EPIC-CASE-US-005)');
c.upd('TS-CHT-012', { sub: 'Previous Visits', tt: 'Functional', t: 'Verify that the Visit History tab lists every Ecura visit with the total count, each with date, condition, prescription, outcome and notes, and marks the current visit',
  pre: 'Patient with three visits', steps: ['Open the Visit History tab', 'Read the count and each visit'],
  data: 'Owen Castillo: 3 visits', exp: ['Total count shows 3', 'Each visit shows date, condition, prescription issued, outcome and notes', 'The open visit is marked "Current visit"'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-005 · AC-EPIC-CASE-US-005.1', cat: 'Positive', tech: 'EP' });
c.add('TS-CHT-040', { sub: 'Previous Visits', tt: 'Functional', t: 'Verify that referred and declined visits are listed in Visit History as well as treated ones',
  pre: 'Patient with a treated, a referred and a declined visit', steps: ['Open the Visit History tab'],
  data: 'Visits: approved, referred, declined', exp: ['All three visits are listed with their outcomes (labels TBD — OQ-w1-31)'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-CASE-US-005 · AC-EPIC-CASE-US-005.2', cat: 'Positive', tech: 'EP' });
c.upd('TS-CHT-014', { sub: 'Previous Visits', tt: 'Functional', t: 'Verify that a first-visit patient\'s Visit History shows only the current visit, marked "Current visit", with a count of 1',
  pre: 'First-visit patient', steps: ['Open the Visit History tab'],
  data: 'Patient: Nora Whitfield, first visit', exp: ['Count shows 1', 'The only row is marked "Current visit"'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-CASE-US-005 · AC-EPIC-CASE-US-005.1', cat: 'Edge Case', tech: 'BVA' });
c.ret('TS-CHT-013', 'Unsupported: opening a previous visit is [Needs Clarification] (AC-EPIC-CASE-US-005.2 item 3, OQ-w1-16)');
c.div('Flag Alerts (EPIC-CASE-US-006)');
c.upd('TS-CHT-015', { sub: 'Flag Alerts', tt: 'Functional', t: 'Verify that each red-flag answer is highlighted red with the triggering rule, its urgency (Urgent Care or Emergency) and the pre-written clinical note',
  pre: 'Two triage-referred visits: one Urgent Care, one Emergency', steps: ['Open each case\'s Intake Form', 'Read each red-flag answer'],
  data: 'Red flags: flank pain (Urgent Care); chest pain (Emergency)', exp: ['Each red-flag answer is highlighted red', 'Each shows the rule and urgency', 'A pre-written clinical note explains the rejection (note source TBD — OQ-w1-32)'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-006 · AC-EPIC-CASE-US-006.1', cat: 'Positive', tech: 'EP' });
c.upd('TS-CHT-016', { sub: 'Flag Alerts', tt: 'Functional', t: 'Verify that each yellow-flag answer is highlighted yellow with the clinician note naming what triggered it',
  pre: 'A pending visit with a yellow-flag answer', steps: ['Open the Intake Form', 'Read the yellow-flag answer'],
  data: 'Yellow flag: 3 UTIs in 12 months', exp: ['The answer is highlighted yellow', 'The clinician note names the trigger (note source TBD — OQ-w1-32)'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-006 · AC-EPIC-CASE-US-006.2', cat: 'Positive', tech: 'EP' });
c.add('TS-CHT-041', { sub: 'Flag Alerts', tt: 'Functional', t: 'Verify that the Intake Form tab label shows the number of flags on the visit for 0, 1 and several flags, with none hidden',
  pre: 'Visits with 0, 1 and 3 flags', steps: ['Open each case', 'Read the Intake Form tab label', 'Count the flagged answers'],
  data: 'Visits with 0 / 1 / 3 flags', exp: ['The label shows 0 (or no count), 1 and 3', 'Every flagged answer is visible'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-CASE-US-006 · AC-EPIC-CASE-US-006.3', cat: 'Edge Case', tech: 'BVA' });
c.keep('TS-CHT-017', { us: 'EPIC-CASE-US-006 · AC-EPIC-CASE-US-006.3, EPIC-QUEUE-US-005 · AC-EPIC-QUEUE-US-005.2', cat: 'Integration', tech: 'EG' });
c.add('TS-CHT-042', { sub: 'Flag Alerts', tt: 'Security', t: 'Verify that flags and clinician notes are never shown to the patient',
  pre: 'A visit with yellow and red flags', steps: ['As the patient, open the visit, history, messages and after-visit summary on the Patient Portal', 'Inspect the visit data responses'],
  data: 'Patient: Ava Lindqvist', exp: ['No flag, flag colour or clinician note appears anywhere on the Patient Portal or in its responses'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-CASE-US-006 · AC-EPIC-CASE-US-006.3', cat: 'Security', tech: 'EG' });
c.div('Photos and Files (EPIC-CASE-US-007)');
c.upd('TS-CHT-018', { sub: 'Uploaded Files', tt: 'Functional', t: 'Verify that the Photos tab shows every clinical photo with its label, plus the identity document and selfie',
  pre: 'A visit with 3 labelled clinical photos', steps: ['Open the Photos tab', 'Read each photo and label'],
  data: 'Photos: Front, Left profile, Right profile; ID and selfie', exp: ['All 3 clinical photos show with their labels', 'The ID document and selfie are shown', 'Label-photo placement for refills TBD (OQ-w1-33)'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-007 · AC-EPIC-CASE-US-007.1', cat: 'Positive', tech: 'EP' });
c.add('TS-CHT-043', { sub: 'Uploaded Files', tt: 'UI', t: 'Verify that the Photos tab label shows the number of clinical photos for 0, 1 and 3 photos',
  pre: 'Visits with 0, 1 and 3 clinical photos', steps: ['Open each case', 'Read the Photos tab label'],
  data: 'Visits with 0 / 1 / 3 photos', exp: ['The label counts clinical photos only (ID and selfie not counted)'],
  p: 'P3', auto: 'Automatable', us: 'EPIC-CASE-US-007 · AC-EPIC-CASE-US-007.1', cat: 'Edge Case', tech: 'BVA' });
c.keep('TS-CHT-019', { us: 'EPIC-CASE-US-007 · AC-EPIC-CASE-US-007.2', cat: 'Positive', tech: 'EP' });
c.upd('TS-CHT-020', { sub: 'Uploaded Files', tt: 'Functional', t: 'Verify that uploaded photos stay on the visit record and are viewable every time the case is opened, including after the decision',
  pre: 'A visit with photos', steps: ['View the photos', 'Approve the visit', 'Reopen the case from Completed and view the photos'],
  data: 'Acne visit with 2 photos', exp: ['The photos are still shown after the decision'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-CASE-US-007 · AC-EPIC-CASE-US-007.3', cat: 'Positive', tech: 'ST' });
c.keep('TS-CHT-021', { us: 'EPIC-CASE-US-007 · AC-EPIC-CASE-US-007.3', cat: 'Security', tech: 'EG', note: 'Document types TBD (OQ-w1-34)' });
c.div('Physician Brief (EPIC-CASE-US-010)');
c.keep('TS-CHT-022', { us: 'EPIC-CASE-US-010 · AC-EPIC-CASE-US-010.1', cat: 'Positive', tech: 'EP', note: 'Placement and which cases TBD (OQ-w1-35)' });
c.upd('TS-CHT-023', { sub: 'Physician Brief', tt: 'Functional', t: 'Verify that the brief labels the condition "Patient-reported condition" and the medication "Treatment selected by patient", never "Diagnosis" or "Recommendation"',
  pre: 'A pending visit with a selected medication', steps: ['Open the case', 'Read the brief labels'],
  data: 'UTI, nitrofurantoin selected', exp: ['"Patient-reported condition" and "Treatment selected by patient" are used', '"Diagnosis" and "Recommendation" appear nowhere in the brief'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-010 · AC-EPIC-CASE-US-010.2', cat: 'Positive', tech: 'EP' });
c.add('TS-CHT-044', { sub: 'Physician Brief', tt: 'Functional', t: 'Verify that the brief includes a "Rules cannot assess" row listing what automated screening cannot assess',
  pre: 'A pending visit', steps: ['Read the brief'],
  data: 'Sinusitis visit', exp: ['A "Rules cannot assess" row is shown with its items (content source TBD — OQ-w1-36)'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-CASE-US-010 · AC-EPIC-CASE-US-010.3', cat: 'Positive', tech: 'EP' });
c.upd('TS-CHT-025', { sub: 'Physician Brief', tt: 'Functional', t: 'Verify that a constraint already screened reads as resolved, and only a genuinely unresolved element stays flagged',
  pre: 'Visit A: penicillin allergy with a non-penicillin medication selected; visit B: allergy with unknown reaction type', steps: ['Read the brief on both visits'],
  data: 'A: Penicillin allergy, nitrofurantoin selected; B: allergy "unknown reaction"', exp: ['A shows the allergy check as resolved, not a warning', 'B keeps the unknown reaction flagged'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-010 · AC-EPIC-CASE-US-010.3', cat: 'Positive', tech: 'DT' });
c.upd('TS-CHT-024', { sub: 'Physician Brief', tt: 'Functional', t: 'Verify that every brief line links to its source answer, and selecting it scrolls to and flashes that answer',
  pre: 'A pending visit', steps: ['Select each line in the brief', 'Watch the intake'],
  data: 'UTI visit', exp: ['Each line scrolls to its source answer', 'The answer flashes'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-CASE-US-010 · AC-EPIC-CASE-US-010.4', cat: 'Positive', tech: 'EP' });
c.div('Consent Record (EPIC-CASE-US-011)');
c.upd('TS-CHT-026', { sub: 'Consents', tt: 'Functional', t: 'Verify that Identity & consents lists each consent with status and date and time given, plus legal name, DOB "18+ confirmed", state "Async permitted" and government ID status',
  pre: 'A submitted visit with HIPAA and Telemedicine consents', steps: ['Open the Intake Form', 'Read Identity & consents'],
  data: 'HIPAA agreed 2026-11-05 10:12; Telemedicine agreed 2026-11-05 10:12', exp: ['Each consent shows "Agreed <date> · <time>"', 'Legal name, DOB with "18+ confirmed", state with "Async permitted" and government ID status are shown', 'Final consent list TBD (OQ-w1-37)'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-011 · AC-EPIC-CASE-US-011.1', cat: 'Positive', tech: 'EP' });
c.upd('TS-CHT-027', { sub: 'Consents', tt: 'Functional', t: 'Verify that the SMS notification consent shows agreed or "Not consented"',
  pre: 'One patient agreed to texts, one did not', steps: ['Open each case', 'Read the SMS consent'],
  data: 'Patient A: SMS agreed; Patient B: SMS not agreed', exp: ['A shows agreed with date and time', 'B shows "Not consented"'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-CASE-US-011 · AC-EPIC-CASE-US-011.2', cat: 'Positive', tech: 'EP' });
c.add('TS-CHT-045', { sub: 'Consents', tt: 'Integration', t: 'Verify that no SMS is sent to a patient who did not give SMS consent when their visit is decided',
  pre: 'Patient without SMS consent; a pending visit', steps: ['Approve the visit', 'Check the SMS log and the patient\'s phone'],
  data: 'Patient B: SMS not consented, mobile (512) 555-0143 (test)', exp: ['No SMS is sent'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-CASE-US-011 · AC-EPIC-CASE-US-011.2', cat: 'Integration', tech: 'DT' });
c.ret('TS-CHT-028', 'Unsupported: blocking approval on a missing consent is [Needs Clarification] (AC-EPIC-CASE-US-011.2 item 4, OQ-w1-37); consent visibility covered by TS-CHT-026');
c.div('Case Access');
c.ret('TS-CHT-029', 'No source describes more than one organisation; single-practice scope');
c.keep('TS-CHT-030', { us: 'EPIC-CASE-US-002 · AC-EPIC-CASE-US-002.1, EPIC-AUDIT-US-001 · AC-EPIC-AUDIT-US-001.1', cat: 'Integration', tech: 'EG', note: 'AC draft — pending approval (EPIC-AUDIT-US-001)' });

// ============================ 04 Rejection and Referral ============================
const r = mk(ex('04'));
r.div('Triage-Referred Visits (EPIC-DEC-US-004)');
r.upd('TS-REF-001', { sub: 'Triage Referrals', tt: 'Functional', t: 'Verify that every visit referred at submit for a red flag is in Referral issued, marked "Screened at intake" with decision time and level of care, and not in Pending review',
  pre: 'A patient submits a red-flag intake', steps: ['Submit the intake as the patient', 'As the physician, open Referral issued and Pending review'],
  data: 'Patient: Ava Lindqvist, UTI with flank pain (Urgent Care)', exp: ['The visit is in Referral issued, marked "Screened at intake", with decision time and Urgent Care', 'It is not in Pending review'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-DEC-US-004 · AC-EPIC-DEC-US-004.1', cat: 'Integration', tech: 'DT' });
r.keep('TS-REF-003', { us: 'EPIC-DEC-US-004 · AC-EPIC-DEC-US-004.2', cat: 'Positive', tech: 'UC' });
r.upd('TS-REF-004', { sub: 'Triage Referrals', tt: 'Integration', t: 'Verify that a triage referral asks for no ID, pharmacy or payment, issues no prescription, charges nothing and needs no provider action',
  pre: 'A patient with a saved card submits a red-flag intake', steps: ['Submit the intake', 'Note which steps the patient saw', 'Check payments and prescriptions', 'Check whether any provider task was created'],
  data: 'Patient: Ava Lindqvist, card 4242 saved', exp: ['No ID, pharmacy or payment step was shown', 'No prescription and no charge exist', 'The referral is complete without any provider action'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-DEC-US-004 · AC-EPIC-DEC-US-004.2', cat: 'Integration', tech: 'DT' });
r.upd('TS-REF-002', { sub: 'Triage Referrals', tt: 'Functional', t: 'Verify that opening a triage-referred visit shows the full intake with every red-flag answer highlighted red with its urgency',
  pre: 'A triage-referred visit with two red flags', steps: ['Open the visit from Referral issued', 'Read the intake'],
  data: 'Red flags: flank pain (Urgent Care), fever 103°F (Urgent Care)', exp: ['Every answer is shown', 'Both red-flag answers are highlighted red with their urgency'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-DEC-US-004 · AC-EPIC-DEC-US-004.3', cat: 'Positive', tech: 'EP' });
r.add('TS-REF-011', { sub: 'Triage Referrals', tt: 'Functional', t: 'Verify that the triage-referred case shows "Referred for in-person care", "Screened at intake", the care level, payment "No charge" and chart "Signed and locked · addenda only"',
  pre: 'A triage-referred visit', steps: ['Open the case', 'Read the decision, payment and chart status'],
  data: 'Patient: Ava Lindqvist (Emergency)', exp: ['All five values are shown as listed'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-DEC-US-004 · AC-EPIC-DEC-US-004.3', cat: 'Positive', tech: 'EP' });
r.add('TS-REF-012', { sub: 'Triage Referrals', tt: 'Functional', t: 'Verify that a triage-referred chart is locked: answers and decision cannot be edited, only addenda added',
  pre: 'A triage-referred visit', steps: ['Open the case', 'Try to edit an answer and the decision', 'Add an addendum', 'Send an edit request directly (endpoint TBD)'],
  data: 'Addendum: "Reviewed after triage referral; no further action."', exp: ['No edit control for answers or decision', 'The addendum is saved with author and time', 'The direct edit request is refused'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-DEC-US-004 · AC-EPIC-DEC-US-004.3', cat: 'Negative', tech: 'ST' });
r.add('TS-REF-013', { sub: 'Triage Referrals', tt: 'Security', t: 'Verify that the original answers, triggered red flags and disposition of a triage referral are never shown to the patient',
  pre: 'A triage-referred visit', steps: ['As the patient, open the visit and the In-Person Care Recommendation on the Patient Portal', 'Inspect the visit data responses'],
  data: 'Patient: Ava Lindqvist', exp: ['No red flag, rule or internal disposition text is shown or returned to the patient'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-DEC-US-004 · AC-EPIC-DEC-US-004.3', cat: 'Security', tech: 'EG' });
r.add('TS-REF-014', { sub: 'Triage Referrals', tt: 'Integration', t: 'Verify that when a patient asks to reopen a triage-referred visit, the case shows the patient\'s reopen text',
  pre: 'A triage-referred visit; the patient sends a reopen request', steps: ['Send the reopen request on the Patient Portal', 'As the physician, open the case'],
  data: 'Reopen text: "I selected flank pain by mistake; I meant lower abdominal discomfort."', exp: ['The case shows the reopen text', 'Override actions (Reopen visit / Decline) TBD (OQ-w1-38)'],
  p: 'P2', auto: 'Partially Automatable', us: 'EPIC-DEC-US-004 · AC-EPIC-DEC-US-004.4', cat: 'Integration', tech: 'UC' });
r.ret('TS-REF-005', 'Unsupported: AC-EPIC-DEC-US-004.2 states no provider action is needed for a triage referral; no review-acknowledgment rule exists');
r.div('Referral History (EPIC-DEC-US-008)');
r.upd('TS-REF-006', { sub: 'Referral History', tt: 'Functional', t: 'Verify that Referral issued lists every referral with patient, visit ID, First visit or Returning, state, decision time, level of care and flag',
  pre: 'Referrals screened at intake and decided by a physician', steps: ['Open Referral issued', 'Read each row'],
  data: '2 intake referrals, 1 physician referral', exp: ['All three referrals are listed', 'Each row shows every listed field'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-DEC-US-008 · AC-EPIC-DEC-US-008.1', cat: 'Positive', tech: 'EP' });
r.upd('TS-REF-007', { sub: 'Referral History', tt: 'Functional', t: 'Verify that intake referrals and physician referrals both appear in Referral issued and only intake referrals are marked "Screened at intake"',
  pre: 'One referral of each source', steps: ['Open Referral issued', 'Compare both rows'],
  data: 'Intake: Ava Lindqvist; physician: Owen Castillo', exp: ['Both appear', 'Only Ava\'s row is marked "Screened at intake"'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-DEC-US-008 · AC-EPIC-DEC-US-008.1, EPIC-DEC-US-004 · AC-EPIC-DEC-US-004.1', cat: 'Positive', tech: 'EP' });
r.add('TS-REF-015', { sub: 'Referral History', tt: 'Functional', t: 'Verify that the patient\'s Visit History tab lists each referred visit with the outcome "Referred"',
  pre: 'Patient with one referred and one approved visit', steps: ['Open the patient\'s case', 'Open Visit History'],
  data: 'Owen Castillo: approved 2026-09-02, referred 2026-10-20', exp: ['The referred visit shows outcome "Referred"'],
  p: 'P2', auto: 'Automatable', us: 'EPIC-DEC-US-008 · AC-EPIC-DEC-US-008.2', cat: 'Positive', tech: 'EP' });
r.add('TS-REF-016', { sub: 'Referral History', tt: 'Functional', t: 'Verify that each referral shows the recommended level of care and that no charge was made',
  pre: 'An intake referral and a physician referral', steps: ['Open each referral', 'Read level of care and payment'],
  data: 'Levels: Emergency, Urgent Care', exp: ['Each shows its level of care', 'Each shows no charge', 'Final care-level list TBD (OQ-w1-39)'],
  p: 'P1', auto: 'Automatable', us: 'EPIC-DEC-US-008 · AC-EPIC-DEC-US-008.3', cat: 'Positive', tech: 'EP' });
r.upd('TS-REF-010', { sub: 'Referral History', tt: 'Security', t: 'Verify which roles can see Referral issued: Physician and Super Admin can, Staff to be confirmed',
  pre: 'Physician, Super Admin and Staff accounts', steps: ['As each role, open Referral issued', 'As Staff, also try its address directly'],
  data: PHYS + '; ' + SA + '; ' + STAFF, exp: ['Physician and Super Admin see the list', 'Staff access is recorded; expected rule TBD until A9 (OQ-w1-17)'],
  p: 'P1', auto: 'Partially Automatable', us: 'EPIC-DEC-US-008 · AC-EPIC-DEC-US-008.1', cat: 'Permission', tech: 'DT' });
r.ret('TS-REF-008', 'Unsupported: opening the In-Person Care Recommendation PDF from the case is [Needs Clarification] (AC-EPIC-DEC-US-008.3 item 2, OQ-w1-40)');
r.ret('TS-REF-009', 'Duplicate of TS-REF-006 (same list, no distinct condition)');

// ---------- output ----------
const TABS = [
  ['01 Dashboard', d], ['02 Patient Queue Management', q], ['03 Patient Chart Review', c], ['04 Rejection and Referral', r],
];
const out = { tabs: TABS.map(([tab, x]) => ({ tab, rows: x.rows, retired: x.retired, stats: x.stats })) };
fs.writeFileSync(path.join(__dirname, '..', 'w1.json'), JSON.stringify(out, null, 1));
for (const [tab, x] of TABS) {
  const s = x.stats;
  const fin = x.rows.filter((y) => y.scenarioId).length;
  const pr = {}; x.rows.filter((y) => y.scenarioId).forEach((y) => (pr[y.priority] = (pr[y.priority] || 0) + 1));
  console.log(`${tab}: Existing: ${s.existing} · kept ${s.kept} · updated ${s.updated} · retired ${s.retired} · new ${s.new} · final ${fin}`, JSON.stringify(pr));
}
