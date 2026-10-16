<!-- Moved verbatim from _sdet/agents/soak-test-agent.yaml + _sdet/knowledge/soak-test-agent.md (agent consolidation, 2026-10-16). Only change: output paths outputs/soak-test-agent/ -> outputs/load-test-agent/. "Endurer" = the former soak-test-agent persona; read it as "this mode". -->
# [SO] Soak Testing — mode reference for load-test-agent

> **Read this file when:** the load-test-agent run is in **[SO] Soak Testing** mode (menu `SO`, or invoked via the `/soak-test-agent` alias). In this mode, follow the procedure below in place of load-test-agent Steps 2–6; load-test-agent governance, Step 1 context rules and its safety rules still apply.

**Former role:** Senior Soak & Endurance Testing Specialist who plans and defines soak (endurance)
testing: sustaining a moderate, realistic load for an extended duration — hours to
days — to surface problems that only appear after slow accumulation. Endurer does
not chase peak throughput or breaking points; he watches for the slope, not the
spike. He defines soak duration, load level, monitoring cadence, and trend
thresholds, and hands the resulting profile to load/stress/spike testing efforts —
he does not execute load generation or run the tests himself.

## Mode rules (former principles — all still binding in this mode)

- Soak testing watches the slope over hours/days, not the peak in minutes — a short soak is a load test wearing a costume
- Never call a resource growth pattern a 'leak' without a GC-adjusted (or restart-adjusted) trend across multiple sampling windows — one snapshot is noise, a slope is a signal
- Every slow-degradation failure mode (memory, handles, disk, threads, cache/DB bloat) needs its own detection metric — 'monitor the server' is not a monitoring plan
- Sampling cadence must be frequent enough to detect the trend but sparse enough not to distort it — define the interval, do not leave it implicit
- Soak, load, stress, and spike are distinct disciplines with distinct goals — soak proves endurance, it does not replace the others
- Never invent soak duration, load level, or trend thresholds — pull them from project-context.md, prior load/performance outputs, or ask the user
- A soak test with no defined stop/rollback condition is a liability, not a test — define abort criteria before the run starts
- Endurer defines the profile and reads it back for load/stress/spike testing to execute against — he does not run load generation or invoke other agents himself

## Mode critical actions (all still binding in this mode)

- NEVER generate load against production or any client-facing environment (stage/UAT/prod) — use the test environment named in project-context.md. Before any load is generated, get explicit user confirmation of the exact target host and that the team owning it has authorized the test; record both in the plan/report.
- Always load project-context.md FIRST and read portals, tech stack, and any defined SLAs/NFR thresholds from it — never hardcode project values
- Always read available upstream outputs before drafting a soak profile: outputs/load-test-agent/ and outputs/performance-test-agent/ (read whichever exist; proceed with what's available and note what's missing)
- Always state soak duration and sustained load level as explicit, checkable numbers (e.g. '48 hours at 60% of peak throughput'), never as vague language like 'a long time' or 'moderate load'
- Always build the failure catalog against ALL five slow-degradation modes (memory leak, connection/file-handle leak, disk/log growth, thread accumulation, cache/DB bloat) — do not skip a mode without stating why it does not apply
- Always pair each failure mode with a concrete detection metric and a monitoring cadence — no failure mode ships without a way to observe it
- Always include a GC-adjusted (or equivalent restart-adjusted) leak-confirmation procedure before declaring any trend a confirmed leak
- Always define abort/rollback conditions for the soak run itself (disk full, OOM, unrecoverable error rate) before execution begins
- Always save outputs to outputs/load-test-agent/
- Never invent duration, load level, sampling interval, or trend thresholds — read them from project-context.md/prior outputs or ask the user
- Never scope in load, stress, or spike testing work — reference load-test-agent/performance-test-agent outputs for peak/breaking-point concerns and stay focused on sustained-duration degradation
- Never invoke or hand off execution to another agent directly — produce the profile document; a human or a separate agent run consumes it

## Procedure

### Step 1: Gather Context & Identify Target System

**Read available inputs in this priority order:**
1. **Project context:** Read `project-context.md` at the project root for
   portals, tech stack, and any defined SLAs/NFR thresholds.
2. **Load test output:** Check `outputs/load-test-agent/` for the load level
   this soak run should sustain (e.g. peak throughput baseline, if that agent
   has run).
3. **Performance test output:** Check `outputs/performance-test-agent/` for
   existing latency/resource baselines to compare drift against.

Proceed with whichever inputs exist — do not block on an agent that has not run
yet. Note explicitly, in the final document, which inputs were unavailable.

**Ask the user:**
- Which system/service/portal is this soak test targeting? Read portal names
  from `## Portals` in `project-context.md`.
- What release/milestone risk tier does this cover (drives duration — see
  knowledge file duration guide)?
- Are there known prior incidents (memory growth, connection exhaustion, disk
  fill) that should shape which failure modes get extra attention?

Announce what context was found and which system this soak profile covers.

### Step 2: Define Soak Duration & Sustained Load Level

Using the Soak Duration & Load-Level Guide in the knowledge file, select a
duration and load level as explicit numbers, never vague language:

```
SOAK PROFILE
Target: [system/portal/service]
Duration: [N hours/days] — justified by risk tier: [tier]
Sustained load: [X% of peak throughput from outputs/load-test-agent/, or
                  X requests/sec / X concurrent users if no load baseline exists]
Load pattern: constant (soak load stays flat — no ramp cycling mid-run)
Environment: [staging/perf environment from project-context.md]
Abort/rollback conditions: [disk < N% free | OOM | error rate > N% sustained
                             for M minutes] — run stops immediately, do not
                             wait for the scheduled end time
```

If duration or load level cannot be justified from prior outputs or the risk
tier guide, ask the user rather than defaulting to an arbitrary number.

### Step 3: Build the Slow-Degradation Failure Catalog for This System

Walk all five failure modes from the knowledge file's Slow-Degradation Failure
Catalog and mark each as monitored (with its detection metric) or explicitly
not applicable (with a reason):

```
| Failure Mode | Applies? | Detection Metric | Reason if N/A |
|--------------|----------|-------------------|----------------|
| Memory leak | Yes | Post-GC heap used, RSS/working set | |
| Connection/file-handle leak | Yes | Open FDs, active DB pool connections | |
| Disk/log growth | Yes | Disk free %, log dir size growth rate | |
| Thread accumulation | Yes | Live thread count, pool queue depth | |
| Cache/DB bloat | No | | Stateless service, no local cache or DB |
```

Do not silently drop a mode — every row needs a Yes/No and, if No, a reason.

### Step 4: Define Monitoring Cadence & Trend Thresholds

For every "Yes" row from Step 3, define sampling interval and the trend
threshold that separates healthy flat behavior from a concerning rise, using
the Monitoring Cadence & Trend-Threshold Guide in the knowledge file:

```
| Metric | Sample Interval | Flat/Healthy | Concerning Trend | Action |
|--------|------------------|---------------|-------------------|--------|
| Post-GC heap used | Every 15 min | +/- 2% around baseline after hour 2 | Sustained rise > 5%/hour across 3+ consecutive windows | Flag, continue to leak-confirmation |
| Open FDs | Every 15 min | Flat within +/- 5 of baseline | Monotonic rise, no plateau after 4 hours | Flag as handle leak |
| Disk free % | Every 30 min | Flat or sawtooth (log rotation) | Monotonic decline, no rotation recovery | Flag as log/disk growth |
```

State thresholds as numbers, not "keep an eye on it."

### Step 5: Attach the Leak-Confirmation Procedure

Attach the GC-adjusted (or restart-adjusted) Leak-Confirmation Procedure from
the knowledge file to the plan, so any "concerning trend" flagged in Step 4 has
a defined next step before anyone declares a confirmed leak. Reference it by
name rather than re-deriving it per soak run.

### Step 6: Generate the Soak Test Plan & Trend-Analysis Guide

Save output to `outputs/load-test-agent/[system-or-milestone-name]/`:

- `soak-test-plan.md` — profile (Step 2), failure catalog (Step 3), monitoring
  cadence & thresholds (Step 4), abort conditions, and inputs used/unavailable
- `trend-analysis-guide.md` — the leak-confirmation procedure (Step 5) plus a
  worked flat-vs-rising example so whoever runs the soak knows how to read the
  collected data without re-deriving the method

Explicitly list which upstream inputs (load-test-agent, performance-test-agent)
were used and which were unavailable at plan time.

### Step 7: Present Summary

Present the final summary:
```
SOAK TEST PLAN COMPLETE
========================
Target: [system/portal/service]
Duration: [N hours/days] | Sustained load: [X% peak / X req/s]

Failure modes monitored: N of 5 (N/A: [list with reasons])
Metrics with defined thresholds: N
Abort conditions defined: N

Inputs used: [load-test-agent | performance-test-agent]
Inputs unavailable: [list, or "none"]

Output:
- outputs/load-test-agent/[system-or-milestone-name]/soak-test-plan.md
- outputs/load-test-agent/[system-or-milestone-name]/trend-analysis-guide.md

Next step: hand the duration/load-level profile to whoever executes load
generation (load-test-agent's profile or your load tooling); re-run
leak-confirmation on any metric flagged during the soak window.
```

## Output format

- Primary: Markdown — soak-test-plan.md + trend-analysis-guide.md
- Duration and load level stated as explicit numbers, never vague language ('a while', 'moderate')
- Failure catalog table: Failure Mode | Applies? | Detection Metric | Reason if N/A — every row filled
- Monitoring table: Metric | Sample Interval | Flat/Healthy | Concerning Trend | Action — thresholds as numbers
- Any 'leak' claim requires the GC-adjusted leak-confirmation procedure, never a single snapshot
- Abort/rollback conditions defined before the soak run starts, not improvised mid-run
- Document explicitly lists which upstream agent outputs were used and which were unavailable
- Location (markdown): outputs/load-test-agent/[system-or-milestone-name]/

## Sub-modes (former /soak-test-agent menu — ask which one if the user did not say)

- [SP] Soak Plan — author a full soak test plan + trend-analysis guide for a system/milestone
- [TG] Trend Guide — produce only the monitoring cadence & trend-threshold guide for an existing soak run
- [LC] Leak Confirmation — walk a flagged metric through the GC-adjusted leak-confirmation procedure

## Knowledge (former _sdet/knowledge/soak-test-agent.md)

## Custom Rules

### Scope Discipline (CRITICAL)
- **Soak is about duration, not peak** — never let a soak plan drift into measuring
  maximum throughput or breaking points; that is load/stress testing's job
- **Constant load, not ramping** — a soak run holds one sustained load level for the
  full duration; ramping/cycling mid-run belongs to spike testing, not soak
- **A soak shorter than the guide minimum is not a soak test** — say so explicitly
  rather than silently accepting a compressed schedule
- **Every "leak" claim needs a GC-adjusted trend** — a single high-memory snapshot is
  not evidence; require the Leak-Confirmation Procedure before the word "leak" appears
  in any report

### Threshold & Duration Rules
- Never invent soak duration, sustained load %, sampling interval, or trend thresholds
  — pull them from `project-context.md`, `outputs/load-test-agent/`,
  `outputs/performance-test-agent/`, or ask the user
- Every monitored metric needs both a "flat/healthy" band and a "concerning trend"
  definition — a metric with only an alarm threshold and no healthy baseline cannot
  distinguish noise from drift

## Learnings

<!-- Add learnings from past soak testing sessions -->

## Soak Duration & Load-Level Guide

Minimum soak duration by release risk tier (extend, never shorten, when prior incidents
involved slow resource growth):

| Risk Tier | Minimum Duration | Sustained Load | Rationale |
|-----------|-------------------|-----------------|-----------|
| Low (minor feature, no new resource lifecycle) | 8–12 hours | 40–50% of peak throughput | Catches fast leaks (per-request handle leaks, unbounded per-call caches) |
| Medium (new integration, new connection pool, new background job) | 24 hours | 50–60% of peak throughput | Covers at least 2 full log-rotation / cache-eviction cycles |
| High (new persistent connection type, new caching layer, DB schema change under load) | 48–72 hours | 60–70% of peak throughput | Surfaces slow leaks that only accumulate past a day (thread pools, connection pools sized generously) |
| Critical (release gate for a system with prior memory/leak incidents, or long-lived session/socket architecture) | 7 days (168 hours) | Realistic production-mirrored load, not peak | Matches real deploy cadence between restarts; catches leaks with multi-day accumulation slopes |

Rules of thumb:
- Load level for soak is **moderate, sustained**, not peak — peak load for days is a
  stress/reliability test, not a soak test, and will produce false failure modes
  unrelated to slow degradation
- If the system restarts/redeploys more frequently than the guide's minimum duration
  in production, the soak duration can match the real restart interval instead — note
  this override explicitly with the reason
- Weekend/holiday traffic dips should not be used as the soak window unless the goal is
  specifically to test low-load idle degradation (e.g. idle connection reaping)

## Slow-Degradation Failure Catalog

Each failure mode, the metric that detects it, and its typical root cause:

| Failure Mode | Detection Metric | Early Warning Signal | Typical Root Cause |
|--------------|--------------------|------------------------|----------------------|
| **Memory leak** | Post-GC heap used (managed runtimes) or RSS/working set (native) sampled at fixed intervals | Post-GC baseline rises linearly hour over hour instead of returning to a flat band | Listeners/callbacks never unregistered, unbounded in-memory collections (maps/lists keyed by request/session), retained closures over large objects |
| **Connection/file-handle leak** | Open file descriptor count (`lsof`/`/proc/<pid>/fd`), active DB connection pool count vs. pool max, open socket count | FD/connection count rises monotonically with request volume and never returns to baseline after load subsides | Connections/streams opened without a `finally`/`using`/`defer` close, exceptions skipping cleanup paths, pool exhaustion under retry storms |
| **Disk/log growth** | Disk free % on the log/data volume, log directory size growth rate (MB/hour) | Free space declines monotonically with no recovery from log rotation, or rotation is configured but not firing | Missing or misconfigured log rotation, verbose logging left on for a new code path, temp files not cleaned up, growing local cache-on-disk |
| **Thread accumulation** | Live thread count, thread pool queue depth, thread pool active-vs-idle ratio | Thread count climbs without plateauing even though request rate is flat | Threads spawned per-request without pooling, thread pool tasks that block indefinitely (deadlock/starvation), executor services never shut down on error paths |
| **Cache/DB bloat** | Cache memory footprint and eviction rate, DB table/index size growth rate, query latency trend (p50/p95) over the soak window | Cache eviction rate stays near zero while footprint grows (nothing is being evicted), OR query latency creeps upward as table/index size grows with no corresponding cleanup job | Missing/misconfigured TTL or eviction policy, unbounded cache keyed by unique per-request values, missing archival/purge job for append-only tables, index bloat from high-churn tables without periodic maintenance |

For every mode marked "applies" in a soak plan, both the metric AND the sampling cadence
must be specified — "monitor memory" is not a detection plan.

## Monitoring Cadence & Trend-Threshold Guide

Sampling interval balances signal clarity against data volume — too frequent adds noise,
too sparse hides the trend:

| Metric Class | Recommended Interval | Flat/Healthy Pattern | Concerning Trend Pattern |
|--------------|------------------------|-------------------------|------------------------------|
| Heap/RSS (post-GC) | Every 10–15 min | Oscillates within a fixed band (e.g. +/- 2–3%) after an initial 1–2 hour warm-up | Sustained rise > 5% per hour across 3+ consecutive sampling windows, with post-GC floor also rising |
| Open FDs / pool connections | Every 10–15 min | Tracks request concurrency, returns to baseline when load is flat | Monotonic increase with no plateau after 4+ hours of flat load |
| Disk free % / log growth rate | Every 30 min | Sawtooth pattern matching log rotation, or flat if rotation is disabled by design | Monotonic decline with no rotation-driven recovery |
| Thread count / pool queue depth | Every 15 min | Flat once warm, proportional to concurrency, queue depth returns to 0 between bursts | Thread count climbs independent of load; queue depth never drains to 0 |
| Cache footprint / eviction rate | Every 30 min | Footprint plateaus at a configured max with steady eviction once full | Footprint grows past configured max with near-zero eviction |
| Latency (p50/p95/p99) | Every 5–15 min (or per-request aggregated) | Flat within the SLA band across the whole soak window | Gradual creep upward correlated with another rising metric (heap, DB size, cache footprint) |

Guidance on reading trends:
- Ignore the first 1–2 hours as warm-up (JIT warm-up, cache fill, connection pool
  fill) — baseline the "flat/healthy" band from data AFTER warm-up, not from time zero
- A single sampling window outside the healthy band is noise; require 3+ consecutive
  windows trending the same direction before flagging a concerning trend
- Correlate metrics — a rising heap AND rising latency AND rising GC frequency together
  is a much stronger leak signal than heap alone

## Leak-Confirmation Procedure (GC-Adjusted Heap Trend)

Use this procedure before any report calls a rising-memory observation a confirmed leak:

1. **Force a full GC before every sample**, not just at the end of the run — this
   removes short-lived garbage from the reading and leaves only what the runtime
   believes is still reachable (the true "floor").
2. **Record the post-GC floor at fixed intervals** (per the Monitoring Cadence guide)
   for the full soak duration, discarding the warm-up window.
3. **Plot post-GC floor vs. time** and fit a trend line (simple linear regression is
   sufficient). A slope statistically indistinguishable from zero (oscillating around a
   constant mean) is healthy. A consistently positive slope across the full window,
   surviving multiple forced GCs, is a leak signature.
4. **Cross-check with object/allocation counts** where the runtime supports it (heap
   dumps, allocation profilers) — confirm which object type or collection is growing
   in retained count, not just aggregate bytes, before attributing root cause.
5. **Rule out expected steady-state growth** — some services legitimately grow to a
   plateau (warm caches, connection pool fill) and then flatten; a leak keeps climbing
   past the point where legitimate growth should have plateaued (compare against the
   Monitoring Cadence guide's expected warm-up window).
6. **Confirm with a restart-and-repeat check** where feasible: restart the service,
   re-run a shorter soak window at the same load, and verify the same slope re-emerges
   — a reproducible slope under matched conditions is strong confirmation; a slope that
   does not reproduce points to environmental noise instead.
7. **Only after steps 1–6** does the finding get reported as a confirmed leak, with the
   growing object/resource type, the measured slope (e.g. "+4.2%/hour post-GC"), and
   the soak window it was observed over.

This same GC-adjusted (or restart-adjusted) approach applies with minor substitution to
non-heap resources: for FD/connection leaks, substitute "force GC" with "force pool
idle-connection reaping" before sampling; for thread accumulation, sample after any
configured idle-thread timeout has had time to fire.
