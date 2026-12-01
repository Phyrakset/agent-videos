# [AI Voice and Smart Slides] Lesson 4.1 · What Is SSRF? A Real Converter Attack · sources

| Fact | Source |
|---|---|
| SSRF hardening in v8.31.0 covered only Gotenberg's Go code; "LibreOffice then fetches any embedded external URLs on its own, completely bypassing the SSRF filters" | https://github.com/gotenberg/gotenberg/security/advisories/GHSA-rm4c-xj6x-49mw (ghsa-bypass.png) |
| Impact list: internal services (localhost, 10.x, 192.168.x), cloud metadata 169.254.169.254, port scanning by timing | same (ghsa-impact.png) |
| CVE-2026-42591: CVSS 8.2, ≤ 8.31.0, fixed 8.32.0, CWE-918 | https://osv.dev/vulnerability/CVE-2026-42591 (opened 2026-11-24) |
| CVE-2026-55229: /forms/libreoffice/convert, Gotenberg v8.33.0 "running with the default configuration" | https://github.com/gotenberg/gotenberg/security/advisories/GHSA-2mrg-35hw-x3x9 (ghsa-default.png) |
| Blind SSRF: "response bodies are not returned to the user" but usable for internal network discovery | same (ghsa-blind.png) |
| "limited local filesystem resource disclosure via image resource loading" | same (ghsa-limited.png) |
| CVSS 7.5 (High) CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N; fixed 8.34.0 | https://osv.dev/vulnerability/CVE-2026-55229 (read 2026-11-25) |
| HTML injection in PDF generators "can be further escalated to server-side request forgery (SSRF), local file disclosure (LFD)" | https://www.intigriti.com/researchers/blog/hacking-tools/exploiting-pdf-generators-a-complete-guide-to-finding-ssrf-vulnerabilities-in-pdf-generators (intigriti-html.png) |

Ours (labelled): receptionist analogy; "protect at the network level" (developed in Lesson 4.3); request-path example.
Not said: advisory dates (GitHub and OSV differ); libcurl; "read any file"; "exploited in the wild". No payloads shown.

## Media credits
Exact-passage captures of github.com/gotenberg security advisories (GHSA-rm4c-xj6x-49mw, GHSA-2mrg-35hw-x3x9) and intigriti.com (PDF-generator SSRF guide), source-only credits.
