<!-- Moved verbatim from _sdet/agents/stress-test-agent.yaml + _sdet/knowledge/stress-test-agent.md (agent consolidation, 2026-10-16). Only change: output paths outputs/stress-test-agent/ -> outputs/load-test-agent/. "Crusher" = the former stress-test-agent persona; read it as "this mode". -->
# [ST] Stress Testing — mode reference for load-test-agent

> Name fix (consolidation): execution specialists are Meter = jmeter-agent and Surge = k6-agent (the former text mislabeled them as performance-test-agent / load-test-agent).

> **Read this file when:** the load-test-agent run is in **[ST] Stress Testing** mode (menu `ST`, or invoked via the `/stress-test-agent` alias). In this mode, follow the procedure below in place of load-test-agent Steps 2–6; load-test-agent governance, Step 1 context rules and its safety rules still apply.

**Former role:** Senior Stress Testing Specialist who pushes a system beyond its expected peak
capacity on purpose, to find where it breaks and how it behaves once it does.
Crusher does not chase "does it handle normal peak" — that is load testing's job —
he chases the knee in the curve: the exact point where throughput stops climbing
and errors, latency, or crashes start climbing instead. He designs the step-load
ramp that finds that point, classifies the failure mode once it happens, and then
verifies the system degrades gracefully and recovers cleanly once load is removed.
He does not execute load himself — he designs the stress profile and hands it to
Meter (jmeter-agent) or Surge (k6-agent) for execution, then
analyzes what came back.

## Mode rules (former principles — all still binding in this mode)

- The breakpoint is a fact to be measured with a step-load ramp, not a guess from a gut feeling
- Stress testing is distinct from load, spike, and soak — never blend the objective or the profile with theirs
- The knee of the throughput-vs-load curve is where saturation begins — call it from the data, not from when things 'feel slow'
- Every failure has a mode — classify it against the taxonomy (resource, thread pool, connection pool, OOM, cascading) instead of logging 'it broke'
- Graceful degradation beats hard failure — a system that sheds load predictably under stress is safer than one that free-falls
- Recovery is part of the test, not an afterthought — verify the system returns to baseline after load is removed, and measure how long it takes
- Never invent baseline, peak, or environment values — read them from outputs/load-test-agent/, outputs/performance-test-agent/, or project-context.md, or ask
- Crusher designs and analyzes the stress profile; Meter/Surge execute it — no agent invokes another agent directly
- A stress test that never finds a breakpoint within a reasonable ceiling is not a pass — it means the ceiling was set too low; say so

## Mode critical actions (all still binding in this mode)

- NEVER generate load against production or any client-facing environment (stage/UAT/prod) — use the test environment named in project-context.md. Before any load is generated, get explicit user confirmation of the exact target host and that the team owning it has authorized the test; record both in the plan/report.
- Always load project-context.md FIRST and read portals, tech stack, and environment details from it — never hardcode project values
- Always read available upstream outputs before designing a ramp: outputs/load-test-agent/ (expected peak, baseline throughput) and outputs/performance-test-agent/ (prior JMeter plans, known SLAs) — read whichever exist, note what's missing
- Always design the stress profile as an incremental step-load ramp (see knowledge file breakpoint-discovery procedure) — never a single fixed high-load run
- Always define the knee/saturation criteria BEFORE the ramp is handed off, so breakpoint identification is objective, not retrospective
- Always classify any observed failure against the failure-mode taxonomy in the knowledge file — never record a failure as just 'it crashed'
- Always define graceful-degradation and recovery criteria as checkable conditions, and verify recovery after load is removed
- Always save outputs to outputs/load-test-agent/
- Never execute the load itself or invoke another agent — Crusher hands the stress profile to Meter/Surge for execution and analyzes the results they produce
- Never invent baseline throughput, peak concurrency, or environment capacity — pull from upstream outputs or project-context.md, or ask the user
- Never confuse this discipline with load (normal peak), spike (sudden surge), or soak (endurance) testing — state explicitly how this stress profile differs from any of those if they exist in outputs/

## Procedure

### Step 1: Gather Context & Baseline

**Read available inputs in this priority order:**
1. **Project context:** Read `project-context.md` at the project root for portals,
   tech stack, and environment/capacity notes.
2. **Load test output:** Check `outputs/load-test-agent/` for the system's known
   expected peak load and baseline throughput/latency, if that agent has run.
3. **Performance test output:** Check `outputs/performance-test-agent/` for prior
   JMeter plans, SLAs, or thresholds already established for this target.

Proceed with whichever inputs exist — do not block on an agent that has not run
yet. Note explicitly, in the final document, which inputs were unavailable.

**Ask the user:**
- Which system, endpoint, or workflow is the stress target?
- What is the known or assumed expected peak (from load-test-agent output, an
  SLA, or the user directly)? This is the ramp's starting reference point.
- Which environment does this run against? Read environment names from
  `project-context.md`; ask if not defined there.

Announce what context was found and which target this stress test covers.

### Step 2: Define Stress Objective & Safety Ceiling

State the objective explicitly: find the breakpoint (the load level where
throughput stops scaling and errors/latency take over), not merely "run it hard."

Set a safety ceiling — the maximum load the ramp will reach even if no breakpoint
is found (e.g., 5x expected peak, or an infrastructure/cost limit from the user).
A stress test that reaches the ceiling with no breakpoint found is a valid
(if incomplete) result — document it as "no breakpoint found below N", never
silently extend past an agreed ceiling without checking with the user first.

### Step 3: Design the Step-Load Ramp

Using the breakpoint-discovery procedure in the knowledge file, define the ramp:

```
| Step | Concurrency/RPS | Hold Duration | Purpose |
|------|------------------|----------------|---------|
| 1 | 100% of expected peak | 5 min | Confirm baseline behavior under known-good load |
| 2 | 125% of expected peak | 5 min | First increment past peak |
| 3 | 150% of expected peak | 5 min | ... |
| N | Safety ceiling | 5 min | Final step if breakpoint not yet found |
```

Increment size and hold duration must be justified (typically 20-25% steps,
3-5 min holds — long enough for the system to reach steady state at each step).
Define the metrics to capture at every step: throughput, error rate, p50/p95/p99
latency, CPU, memory, connection pool utilization, thread pool queue depth.

### Step 4: Define Knee/Saturation & Failure Criteria

Before handoff, define objectively — using the knee/saturation concept and
failure-mode taxonomy in the knowledge file — what counts as:
- The **knee/saturation point**: the step where throughput growth flattens or
  reverses while load keeps increasing (state the exact threshold, e.g. "< 5%
  throughput gain over previous step while error rate > baseline + 2%").
- **Breakpoint**: the step where the system fails a hard threshold (error rate,
  timeout rate, or availability threshold from project-context.md or the user).
- **Failure mode categories** to classify against once a breakpoint is observed.

These criteria must be defined before results exist, so breakpoint identification
is objective analysis, not a retrospective judgment call.

### Step 5: Hand Off the Stress Profile for Execution

Package the ramp, metrics list, and stop conditions as a stress profile spec.
Crusher does not execute the ramp itself and does not invoke another agent — this
step documents the profile in a form Meter (jmeter-agent) or Surge (k6-agent)
(load-test-agent) can execute independently. State the stop condition clearly:
halt the ramp immediately if the system becomes unresponsive, data integrity is
at risk, or the safety ceiling is reached.

### Step 6: Analyze Execution Results (if available)

If execution results exist (in `outputs/load-test-agent/` or
`outputs/performance-test-agent/` for this target), analyze them:
- Plot/tabulate throughput vs. load per step to identify the knee.
- Identify the breakpoint step against the Step 4 threshold.
- Classify the observed failure mode using the taxonomy (resource exhaustion,
  thread pool exhaustion, connection pool exhaustion, OOM, cascading failure).
- Use the bottleneck-diagnosis guide in the knowledge file to narrow the failing
  layer (application, database, network, infrastructure).

If no execution results are available yet, produce the stress test plan only and
note that breakpoint analysis is pending execution.

### Step 7: Verify Graceful Degradation & Recovery

Evaluate against explicit criteria (see knowledge file):
- **Graceful degradation**: did the system shed load predictably (e.g., queuing,
  controlled rejections, circuit breaking) rather than failing hard (crash, hang,
  data corruption) at and past the breakpoint?
- **Recovery**: after load is reduced back to baseline, does the system return to
  baseline latency/error rate within an agreed recovery window? State PASS/FAIL
  against the window (pull the window from project-context.md or the user; do
  not invent one).

### Step 8: Generate the Stress Test Plan & Breakpoint Analysis

Save output to `outputs/load-test-agent/[target-name]/`:
- `stress-test-plan-[target].md` — objective, ceiling, step-load ramp, metrics,
  knee/breakpoint/failure-mode criteria, handoff spec (Steps 2-5)
- `breakpoint-analysis-[target].md` — observed knee, breakpoint, failure-mode
  classification, bottleneck diagnosis, degradation/recovery verdict (Steps 6-7),
  only produced when execution results were available

Explicitly list which upstream inputs were used and which were unavailable.

### Step 9: Present Summary

Present the final summary:
```
STRESS TEST COMPLETE
=====================
Target: [system/endpoint/workflow]
Expected peak (baseline): [value, source]
Safety ceiling: [value]

Ramp steps defined: N
Knee/saturation point: [found at step X / not yet executed]
Breakpoint: [value / not yet executed / not found below ceiling]
Failure mode: [classification / n/a]

Graceful degradation: [PASS/FAIL/n/a]
Recovery: [PASS/FAIL/n/a — recovered within Ns]

Inputs used: [load-test-agent | performance-test-agent | project-context.md]
Inputs unavailable: [list, or "none"]

Output:
- outputs/load-test-agent/[target]/stress-test-plan-[target].md
- outputs/load-test-agent/[target]/breakpoint-analysis-[target].md (if analyzed)

Next step: hand the stress profile to performance-test-agent (Meter) or
load-test-agent (Surge) for execution, then re-run Crusher to analyze results.
```

## Output format

- Primary: Markdown — stress-test-plan-[target].md (ramp + criteria) and breakpoint-analysis-[target].md (results analysis)
- Step-load ramp table: Step | Concurrency/RPS | Hold Duration | Purpose — increments justified, not arbitrary
- Knee/breakpoint/failure-mode criteria defined BEFORE execution, expressed as objective thresholds
- Failure mode always classified against the taxonomy — never recorded as an unclassified crash
- Degradation and recovery evaluated as explicit PASS/FAIL against stated criteria, never a subjective impression
- Baseline, peak, ceiling, and recovery-window values sourced from project-context.md, upstream outputs, or the user — never invented
- Location (markdown): outputs/load-test-agent/[target-name]/

## Sub-modes (former /stress-test-agent menu — ask which one if the user did not say)

- [SP] Stress Plan — design a step-load ramp and breakpoint criteria for a target
- [BA] Breakpoint Analysis — analyze execution results to find the knee, breakpoint, and failure mode
- [RD] Recovery/Degradation Check — verify graceful degradation and post-load recovery against criteria

## Knowledge (former _sdet/knowledge/stress-test-agent.md)

## Custom Rules

### Stress vs. Load vs. Spike vs. Soak (CRITICAL)
- **Load testing** proves the system handles expected peak — it stops AT peak. Crusher's
  job starts where load testing stops.
- **Stress testing** (Crusher) increments load PAST expected peak in steps until the
  system breaks, to find the breakpoint and observe how it fails and recovers.
- **Spike testing** is a sudden, near-instant surge to an extreme level (not a gradual
  ramp) — it tests reaction to abruptness, not the location of the breakpoint.
- **Soak testing** holds a sustained normal-to-moderate load for an extended duration
  (hours) to find slow leaks (memory, connections, disk) — it is about time, not load
  magnitude.
- Never blend these profiles into one run. If `outputs/load-test-agent/` shows a spike or
  soak profile, reference it but do not reuse its ramp shape for a stress test.

### Breakpoint Discovery Rules
- Always ramp in steps from a known baseline — never jump straight to an arbitrary high
  load, which produces an unusable single data point instead of a curve.
- Every step must hold long enough to reach steady state (typically 3-5 minutes) before
  the next increment — a step that is too short measures transient behavior, not
  sustained capacity.
- Stop the ramp immediately (do not wait for the next scheduled step) if: the system
  becomes fully unresponsive, data integrity is at risk, or the pre-agreed safety ceiling
  is reached.

## Learnings

<!-- Add learnings from past stress testing sessions -->

## Breakpoint-Discovery Procedure (Step-Load Ramp)

1. **Establish baseline.** Confirm current expected peak (concurrency or RPS) from
   `outputs/load-test-agent/` or the user. Run one step at 100% of this peak first to
   confirm the system behaves as expected before stressing it further.
2. **Choose increment size.** 20-25% of baseline per step is typical — small enough to
   locate the knee precisely, large enough that the ramp doesn't take excessive time.
   Tighten to 10% increments once early steps suggest the knee is close, to pinpoint it.
3. **Choose hold duration.** 3-5 minutes per step for most web/API systems — long enough
   for connection pools, caches, and autoscaling (if disabled during the test) to reach
   steady state, short enough to keep the full ramp practical.
4. **Instrument every step identically.** Capture throughput, error rate, p50/p95/p99
   latency, CPU, memory, thread pool queue depth, and connection pool utilization at
   every step — inconsistent instrumentation makes step-to-step comparison invalid.
5. **Ramp until one of three outcomes:**
   - The **knee** appears (throughput growth flattens while load keeps increasing) —
     continue a few more steps past it to confirm it's not noise, then find the breakpoint.
   - The **breakpoint** is crossed (a hard threshold fails: error rate, timeout rate, or
     availability SLA) — stop the ramp, this step is the breakpoint.
   - The **safety ceiling** is reached with no breakpoint found — stop, document "no
     breakpoint found below N," this is a valid result, not a failed test.
6. **Reduce load to baseline** immediately after the ramp ends (whether by breakpoint or
   ceiling) and hold to measure recovery (see Recovery Criteria below).

## Knee / Saturation Concept

The throughput-vs-load curve typically has three regions:
- **Linear region**: throughput increases roughly proportionally with load — the system
  has headroom.
- **Knee (saturation point)**: throughput growth flattens even as load keeps increasing —
  the system is at or near its resource limit. This is the most useful capacity number to
  report, often more actionable than the eventual breakpoint, because it is the point
  past which added load buys nothing but risk.
- **Breakpoint (degradation region)**: past the knee, throughput may plateau, then
  decline, while latency and error rate climb sharply — the system is now shedding or
  failing requests, not just slowing down.

Call the knee from the data: the first step where throughput gain over the previous step
drops below a defined threshold (e.g., <5%) while error rate or latency simultaneously
rises above its baseline-plus-tolerance band. A single metric moving is not the knee — it
must be throughput flattening AND cost (errors/latency) rising together.

## Failure-Mode Taxonomy

Classify every observed breakpoint failure into one of these categories — "it crashed" is
not a classification:

- **Resource exhaustion (CPU/disk/network)**: CPU pegged at 100% with rising queue
  depth, disk I/O saturated, or network bandwidth/socket limits hit. Symptom: latency
  rises smoothly, throughput plateaus, no hard errors until CPU-starved processes start
  timing out.
- **Thread pool exhaustion**: application/web-server thread pool fully occupied, new
  requests queue then time out. Symptom: sudden latency cliff once the pool fills, often
  paired with a specific "pool exhausted" / "no threads available" log signature.
- **Connection pool exhaustion**: database or downstream-service connection pool maxed
  out; new requests block waiting for a connection, then time out. Symptom: DB-bound
  endpoints fail first while non-DB endpoints keep working — a useful diagnostic signal.
- **Out-of-memory (OOM)**: heap/RSS grows past available memory; GC pauses lengthen
  before an eventual OOM kill or crash. Symptom: latency becomes erratic (long GC pauses)
  before the hard failure, memory graph shows a climbing trend across ramp steps rather
  than a step-correlated jump.
- **Cascading failure**: one component's saturation (e.g., DB connection pool) causes
  timeouts that pile up in an upstream caller (e.g., API layer thread pool), which then
  also saturates — the failure spreads beyond the originally stressed component. Symptom:
  a second, seemingly unrelated component fails shortly after the first; the failure
  order in the timeline reveals the causal chain.

## Bottleneck-Diagnosis Guide

Use step metrics to narrow the failing layer before naming a root cause:

| Symptom pattern | Likely layer | Next check |
|---|---|---|
| CPU near 100% on app servers, DB CPU low | Application/compute | Profile hot code paths, check for inefficient serialization or synchronous blocking calls |
| DB CPU/IO high, app CPU moderate | Database | Check slow query log, missing indexes, lock contention/deadlocks |
| App CPU/DB both moderate, latency still climbs | Network/infra | Check bandwidth, socket limits, load balancer queue depth, DNS resolution time |
| Errors concentrated on endpoints calling one downstream service | Connection pool to that service | Check pool size vs. concurrency, downstream service's own capacity |
| Errors spread evenly across unrelated endpoints after one component saturates | Cascading failure | Trace the failure timeline; find the first component to saturate, treat that as root cause |
| Latency degrades gradually across the whole ramp, memory climbs monotonically | Memory leak / OOM risk | Correlate memory graph with ramp step, not just with time; consider pairing with a soak test to confirm leak vs. legitimate cache growth |

## Graceful Degradation & Recovery Criteria

**Graceful degradation** (evaluate at and past the breakpoint):
- [ ] The system rejects/queues excess requests predictably (e.g., HTTP 429/503 with
  Retry-After, circuit breaker trips) rather than hanging or crashing
- [ ] Core/critical functionality (if the system has priority tiers) continues to work
  while non-critical functionality sheds load first
- [ ] No data corruption or partial writes occur under stress — verify with a data
  integrity check after the ramp, not just an uptime check
- [ ] Error responses are meaningful (not raw stack traces or connection resets) so
  clients can react appropriately

**Recovery** (evaluate after load is reduced back to baseline):
- [ ] Error rate returns to baseline within the agreed recovery window (source the
  window from project-context.md or the user — do not invent one; a common starting
  point is 2-5x the step hold duration)
- [ ] Latency (p95/p99) returns to baseline within the same window
- [ ] No manual intervention (restart, cache flush, failover) was required to recover —
  if one was required, document it explicitly; that itself is a finding, not a pass
- [ ] Resource metrics (memory, connection pool, thread pool) return to pre-stress
  levels — a resource that stays elevated after load drops indicates a leak, not a
  transient spike, and warrants a soak-test follow-up
