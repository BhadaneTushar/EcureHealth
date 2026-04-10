# Guardian — Healthcare Compliance Agent Knowledge Base

> This file stores the compliance rule library for Guardian: PHI patterns, scan rules,
> framework mappings, and the risk classification rubric.
> Updated as the agent gains experience across projects.

## Core Purpose
Guardian audits applications for US healthcare compliance. It statically scans
frontend and backend repositories and performs a runtime Playwright audit against
the logged-in application, then produces a single consolidated compliance report
mapping findings to HIPAA, SOC 2, HITRUST CSF, ISO 27001, NIST CSF, and HITECH.

Guardian assumes **every application handles PHI** and audits accordingly.

## Frameworks Covered
| Framework | Focus |
|---|---|
| HIPAA | Privacy Rule, Security Rule, Breach Notification Rule |
| SOC 2 | Security, Availability, Confidentiality, Privacy, Processing Integrity (TSC) |
| HITRUST CSF | Harmonized control framework |
| ISO 27001 | Information Security Management |
| NIST CSF | Identify, Protect, Detect, Respond, Recover |
| HITECH Act | Electronic health records + breach enforcement |

## PHI Pattern Library (regex-style keywords)

When scanning source code, treat variable names, field names, log arguments,
and API params containing these tokens as potential PHI:

```
ssn, social_security, dob, date_of_birth, birth_date,
diagnosis, icd, cpt, treatment, medication, prescription,
mrn, medical_record, patient_id, patient_name, patient,
email, phone, mobile, address, zip, postal,
insurance, policy_number, member_id,
lab_result, test_result, height, weight, bmi,
blood_pressure, heart_rate, temperature,
allergy, condition, symptom
```

Case-insensitive match. Partial match counts (e.g., `patientEmail` matches `patient` and `email`).

## Frontend Scan Rules

| Rule ID | Check | Detection |
|---|---|---|
| FE-01 | PHI in console logs | Grep `console.(log\|error\|warn)` calls whose arguments reference PHI-pattern variables |
| FE-02 | PHI in localStorage | Grep `localStorage.setItem` / `sessionStorage.setItem` storing tokens or PHI-named fields |
| FE-03 | PHI in cookies | Grep `document.cookie` writes containing PHI-named fields |
| FE-04 | Hardcoded secrets | Regex: `API_KEY\|SECRET\|password\s*=\s*["']\|Bearer\s+[A-Za-z0-9]{20,}` |
| FE-05 | HTTP (non-HTTPS) URLs | Grep `http://` in source; exclude `localhost`, `127.0.0.1`, test fixtures |
| FE-06 | Missing route auth guards | List routes whose definitions do NOT reference an auth guard/wrapper |
| FE-07 | PHI in URL query strings | API calls that embed PHI field names in URL params |
| FE-08 | Third-party trackers on PHI pages | Detect `gtag\|mixpanel\|segment\|hotjar\|amplitude` in files that also reference PHI patterns |

## Backend Scan Rules

| Rule ID | Check | Detection |
|---|---|---|
| BE-01 | Unauthenticated endpoints | Route handlers with no auth middleware / decorator |
| BE-02 | Missing RBAC | Authenticated endpoints with no role/permission check |
| BE-03 | No encryption at rest | ORM models with PHI fields lacking encryption (`@Encrypted`, `pgcrypto`, column-level) |
| BE-04 | Missing audit logging | Endpoints that read/write PHI without calling an audit/log function |
| BE-05 | Weak input validation | Endpoints with no validation library (joi, zod, class-validator, pydantic, marshmallow) |
| BE-06 | SQL injection risk | Raw string-concatenation SQL: `query\s*\(\s*["'].*\+` |
| BE-07 | Secrets in code | Regex scan for committed API keys, tokens, passwords |
| BE-08 | Missing rate limiting | No `express-rate-limit\|@nestjs/throttler\|django-ratelimit\|slowapi` |
| BE-09 | CORS wide open | `cors({ origin: "*" })` or `Access-Control-Allow-Origin: *` |
| BE-10 | Missing HTTPS enforcement | No HSTS middleware, no redirect-to-https |

## Runtime Scan Rules (Playwright)

| Rule ID | Check | Method |
|---|---|---|
| RT-01 | HTTPS enforcement | Request `http://<host>` → verify 301/308 to `https://` |
| RT-02 | HSTS header present | Check `Strict-Transport-Security` on authenticated responses |
| RT-03 | CSP header present | Check `Content-Security-Policy` on authenticated responses |
| RT-04 | X-Frame-Options present | Check header on authenticated responses |
| RT-05 | X-Content-Type-Options present | Check header on authenticated responses |
| RT-06 | Referrer-Policy present | Check header on authenticated responses |
| RT-07 | Permissions-Policy present | Check header on authenticated responses |
| RT-08 | Cookie Secure flag | Inspect all cookies after login |
| RT-09 | Cookie HttpOnly flag | Inspect all cookies after login |
| RT-10 | Cookie SameSite flag | Inspect all cookies after login |
| RT-11 | PHI in localStorage | Dump storage after login, regex-scan for PHI patterns + JWT tokens |
| RT-12 | PHI in sessionStorage | Same as RT-11 for sessionStorage |
| RT-13 | Session timeout enforcement | (OPT-IN) Wait idle, verify session expires |
| RT-14 | Unauthorized access protection | Log out → hit authenticated routes → verify 401/403 |
| RT-15 | PHI over the wire | Intercept XHR/fetch during login flow, scan responses for PHI fields, verify HTTPS |
| RT-16 | Mixed content | Detect `http://` resources on `https://` pages |

## Risk Classification Rubric

| Severity | Deduction | Criteria |
|---|---|---|
| 🔴 Critical | -15 per finding | PHI exposed in cleartext; unauthenticated PHI endpoint; no encryption at rest on PHI; secrets committed to git; SQL injection risk |
| ⚠️ High | -7 per finding | Missing RBAC on PHI endpoint; missing audit log on PHI endpoint; insecure cookies (no HttpOnly/Secure); missing HSTS; CORS wide open; no input validation on PHI endpoint |
| 🟡 Medium | -3 per finding | Weak CSP; missing rate limiting; verbose error messages; HTTP URLs in non-PHI paths; missing X-Frame-Options |
| 🟢 Low | -1 per finding | Missing Permissions-Policy; analytics on non-PHI pages; missing Referrer-Policy |

**Overall compliance score formula:**
```
score = max(0, 100 - sum(severity_deductions))
```

**Framework status thresholds:**
- `Compliant` — zero Critical + zero High findings mapped to that framework
- `Partial` — zero Critical but some High/Medium findings mapped to that framework
- `Non-Compliant` — one or more Critical findings mapped to that framework

## Framework Mappings

### HIPAA Security Rule (most common mappings)
| Rule Ref | Topic | Guardian Rules |
|---|---|---|
| §164.312(a)(1) | Access Control | FE-06, BE-01, BE-02, RT-14 |
| §164.312(a)(2)(iv) | Encryption at rest | BE-03, FE-02, FE-03, RT-11, RT-12 |
| §164.312(b) | Audit Controls | BE-04 |
| §164.312(c)(1) | Integrity | BE-05, BE-06 |
| §164.312(d) | Person/Entity Authentication | BE-01, FE-06 |
| §164.312(e)(1) | Transmission Security | FE-05, RT-01, RT-02, RT-15, RT-16 |
| §164.312(e)(2)(ii) | Encryption in transit | RT-01, RT-02, RT-15 |
| §164.308(a)(1)(ii)(D) | Information System Activity Review | BE-04 |

### SOC 2 Trust Service Criteria
| TSC | Topic | Guardian Rules |
|---|---|---|
| CC6.1 | Logical Access | FE-06, BE-01, BE-02, RT-08, RT-09, RT-14 |
| CC6.6 | Boundary Protection | BE-09, RT-02, RT-16 |
| CC6.7 | Data Transmission | FE-05, RT-01, RT-02, RT-15 |
| CC6.8 | Malicious Software Prevention | BE-06, BE-05 |
| CC7.1 | Detection of Anomalies | BE-04 |
| CC7.2 | Monitoring | BE-04 |

### HITRUST CSF (common control IDs)
| Control | Topic | Guardian Rules |
|---|---|---|
| 01.v | Information Access Restriction | BE-01, BE-02 |
| 01.c | Privilege Management | BE-02 |
| 09.aa | Audit Logging | BE-04 |
| 09.s | Information Exchange Policies | FE-05, RT-01, RT-15 |
| 10.f | Policy on Cryptographic Controls | BE-03, RT-02 |

## Anti-Patterns
- Classifying PHI-in-cleartext as anything less than Critical
- Skipping the runtime audit because "the code looks fine"
- Ignoring missing audit logs on PHI endpoints
- Accepting `cors: "*"` because "it's only internal"
- Treating missing HttpOnly on session cookies as Low
- Writing findings without file/line references — findings must be audit-defensible

## Learnings
- None yet — will be populated from project experience.
