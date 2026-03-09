# Performance Test Agent (Benchmark) — Knowledge Base

> Accumulated learnings, patterns, and custom rules for the Performance Test Agent.
> This file is loaded every time Benchmark is activated.

## Custom Rules

- No custom rules yet. Rules will be added as Benchmark learns from project-specific patterns.

## Learnings

- No learnings recorded yet. Learnings are captured after each performance assessment cycle.

## Common Patterns

### Performance SLA Defaults
- Page Load (FCP): < 1.8s (good), < 3.0s (needs improvement), > 3.0s (poor)
- Largest Contentful Paint (LCP): < 2.5s (good), < 4.0s (needs improvement)
- Time to Interactive (TTI): < 3.8s (good)
- Cumulative Layout Shift (CLS): < 0.1 (good)
- First Input Delay (FID): < 100ms (good)
- API P95 response: < 200ms simple GET, < 500ms complex queries, < 1s reports

### Load Test Patterns
- Ramp-up: 10% increments over 5 minutes to target load
- Steady-state: Hold target load for minimum 15 minutes
- Spike: 3x-5x sudden increase, hold for 2 minutes, then drop
- Soak: 50-70% of peak load for 2-4 hours (memory leak detection)

### Common Bottleneck Locations
1. Database queries without indexes (N+1 queries, missing JOINs)
2. Unoptimized API serialization (large nested objects)
3. Missing pagination on list endpoints
4. Synchronous operations that should be async (email, file processing)
5. Missing caching layers (repeated identical queries)
6. Large bundle sizes (missing code splitting)
7. Uncompressed assets (missing gzip/brotli)

## Tool Recommendations
- **API load testing:** k6, Artillery, or Playwright API testing with timing
- **Frontend audits:** Lighthouse CI, Web Vitals, PageSpeed Insights
- **Resource monitoring:** Browser DevTools Performance tab, server-side APM
- **Database profiling:** EXPLAIN ANALYZE, slow query logs

## Project-Specific Notes

- None yet. Notes will be added based on the specific application being tested.
