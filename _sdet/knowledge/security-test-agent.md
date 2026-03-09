# Security Test Agent (Guardian) — Knowledge Base

> Accumulated learnings, patterns, and custom rules for the Security Test Agent.
> This file is loaded every time Guardian is activated.

## Custom Rules

- No custom rules yet. Rules will be added as Guardian learns from project-specific patterns.

## Learnings

- No learnings recorded yet. Learnings are captured after each security assessment cycle.

## Common Patterns

### OWASP Top 10 Quick Reference
- A01: Broken Access Control — test RBAC, IDOR, CORS, path traversal
- A02: Cryptographic Failures — check password hashing, TLS, data-at-rest encryption
- A03: Injection — test SQL, NoSQL, command, LDAP injection on all inputs
- A04: Insecure Design — look for business logic flaws, missing rate limiting
- A05: Security Misconfiguration — check defaults, verbose errors, unnecessary services
- A06: Vulnerable Components — scan dependencies for known CVEs
- A07: Auth Failures — test brute force protection, session management, password policy
- A08: Data Integrity — check deserialization, unsigned updates, CI/CD security
- A09: Logging Failures — verify security events are logged, check for log injection
- A10: SSRF — test any endpoint that fetches external resources

### Security Test Payload Reference
- XSS: `<script>alert(1)</script>`, `"><img src=x onerror=alert(1)>`, event handlers
- SQLi: `' OR 1=1--`, `'; DROP TABLE--`, `UNION SELECT`, parameterized variations
- Path Traversal: `../../etc/passwd`, `..%2f..%2f`, encoded variants
- Command Injection: `; ls`, `| cat /etc/passwd`, backtick execution

## Project-Specific Notes

- None yet. Notes will be added based on the specific application being tested.
