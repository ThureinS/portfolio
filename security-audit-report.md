# Security Audit Report

**Project**: Thurein Soe Portfolio
**Date**: 2026-04-04
**Auditor**: Claude Security Audit
**Frameworks**: OWASP Top 10:2025 + NIST CSF 2.0
**Mode**: full

---

## Executive Summary

| Metric | Count |
|--------|-------|
| CRITICAL | 0 |
| HIGH | 1 |
| MEDIUM | 3 |
| LOW | 4 |
| INFO | 3 |
| Security hotspots | 10 |
| Code smells | 3 |
| **Total findings** | **11** |

**Overall Risk Assessment**: Low risk. Static single-page portfolio with no backend, no auth, no database, no user input. Primary gap is missing HTTP security headers in next.config.ts.

---

## OWASP Top 10:2025 Coverage

| OWASP ID | Category | Findings | Status |
|----------|----------|----------|--------|
| A01:2025 | Broken Access Control | 0 | Acceptable |
| A02:2025 | Security Misconfiguration | 1 | Needs Attention |
| A03:2025 | Software Supply Chain Failures | 1 | Acceptable |
| A04:2025 | Cryptographic Failures | 0 | Acceptable |
| A05:2025 | Injection | 1 | Acceptable |
| A06:2025 | Insecure Design | 1 | Needs Attention |
| A07:2025 | Authentication Failures | 0 | N/A |
| A08:2025 | Software or Data Integrity Failures | 0 | Acceptable |
| A09:2025 | Security Logging and Alerting Failures | 1 | Acceptable |
| A10:2025 | Mishandling of Exceptional Conditions | 0 | Acceptable |

---

## HIGH Findings

### [HIGH-001] Missing HTTP Security Headers

- **Severity**: HIGH
- **OWASP**: A02:2025 (Security Misconfiguration)
- **CWE**: CWE-16, CWE-693, CWE-1021
- **NIST CSF**: PR.PS-01
- **Location**: `next.config.ts:3-5`
- **Attack Vector**: Site is frameable (clickjacking), MIME-sniffable, leaks referrer to external links, no CSP.
- **Impact**: Clickjacking, MIME confusion, referrer leakage to GitHub/LinkedIn.
- **Remediation**: Add headers() to next.config.ts with X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy, Permissions-Policy, and baseline CSP.

---

## MEDIUM Findings

### [MEDIUM-001] Email Address Exposed in Client Bundle

- **Severity**: MEDIUM
- **OWASP**: A02:2025
- **CWE**: CWE-200, CWE-359
- **NIST CSF**: PR.DS-01
- **Location**: `src/data/siteConfig.ts:4`
- **Impact**: Email harvestable from JS bundle and mailto href.
- **Remediation**: Accept risk (standard for portfolios) or obfuscate.

### [MEDIUM-002] External URLs Without Protocol Validation

- **Severity**: MEDIUM
- **OWASP**: A05:2025
- **CWE**: CWE-79, CWE-116
- **NIST CSF**: PR.DS-02
- **Location**: `src/components/ProjectCard.tsx:81,92`
- **Impact**: If data becomes dynamic, javascript: URI = XSS.
- **Remediation**: Add safeExternalUrl() validator.

### [MEDIUM-003] Particle Engine Failure Silently Swallowed

- **Severity**: MEDIUM
- **OWASP**: A09:2025
- **CWE**: CWE-390, CWE-755
- **NIST CSF**: DE.AE-02
- **Location**: `src/components/ParticleBackground.tsx:15-21`
- **Impact**: Unhandled rejection; silent failure with no logging.
- **Remediation**: Add .catch() with error logging.

---

## LOW Findings

### [LOW-001] Unpinned Dependency Versions
- **Location**: `package.json` — caret ranges on all deps
- **Remediation**: Pin exact versions, use npm ci.

### [LOW-002] Resume Link Points to Missing File
- **Location**: `src/components/Hero.tsx:138` — /Thurein_Soe_CV.pdf missing
- **Remediation**: Add PDF or remove button.

### [LOW-003] Missing robots.txt and security.txt
- **Remediation**: Add public/robots.txt and public/.well-known/security.txt.

### [LOW-004] Dead Code: siteConfig.meta Never Used
- **Location**: `src/data/siteConfig.ts:11-16`
- **Remediation**: Delete or wire into layout.tsx.

---

## INFO Findings

### [INFO-001] suppressHydrationWarning on html element
Standard next-themes requirement. Not a vulnerability.

### [INFO-002] OG Image Reference to Non-Existent File
/og-image.png referenced but missing. Dead code.

### [INFO-003] External Links Correctly Hardened (PASS)
All target="_blank" links use rel="noopener noreferrer".

---

## Security Hotspots

| # | Location | Risk if Modified |
|---|----------|-----------------|
| 1 | ParticleBackground.tsx | Silent failure, future CDN exposure |
| 2 | ProjectCard/SocialLinks URLs | XSS if data becomes dynamic |
| 3 | next/image config | SSRF if wildcard remotePatterns added |
| 4 | MobileMenu body overflow | Race condition with future modals |
| 5 | ThemeProvider DOM attribute | Injection if theme value dynamic |
| 6 | Navbar IntersectionObserver | DOM injection corrupts nav |
| 7 | Footer scrollToTop | ReferenceError if SSR |
| 8 | next.config.ts empty | Any wildcard opens surface |
| 9 | Contact mailto | Header injection if dynamic |
| 10 | No Error Boundaries | Full-page blank on render error |

---

## Clean Checks (PASS)

- No unsafe innerHTML patterns anywhere
- No hardcoded secrets, keys, or tokens
- No .env files committed
- No process.env in client bundle
- No external CDN scripts (fonts self-hosted)
- npm audit: 0 vulnerabilities (473 packages)
- Git history: no secrets found
- TypeScript strict mode: enabled

---

## Recommendations (Priority Order)

1. Add security headers to next.config.ts (HIGH-001)
2. Add .catch() to particle engine init (MEDIUM-003)
3. Add missing resume PDF or remove link (LOW-002)
4. Add safeExternalUrl() validator (MEDIUM-002)
5. Add robots.txt and security.txt (LOW-003)
6. Clean up dead siteConfig.meta (LOW-004)
7. Pin dependency versions (LOW-001)
8. Add React Error Boundary (HOTSPOT-10)

---

## Methodology

| Aspect | Details |
|--------|---------|
| Phases executed | 1 (Recon), 2 (White-box), 4 (Hotspots), 5 (Smells) |
| Frameworks detected | Next.js 16.2.2, Tailwind CSS v4, Motion v12 |
| Gray-box testing | Skipped (no auth, no API) |
| OWASP Top 10:2025 | 10/10 categories covered |
| npm audit | 0 vulnerabilities |

---

*Report generated by Claude Security Audit*
