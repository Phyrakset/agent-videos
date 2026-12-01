# [AI Voice and Smart Slides] Lesson 4.3 · Eight Defences for a Safe Slide Pipeline · sources

| Fact | Source |
|---|---|
| "Disable the support for the following of the redirection in your web client"; DNS resolution "can be used by an attacker to bind a legit domain name to an internal IP address" | https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html (owasp-redirect.png; DNS line read 2026-11-25) |
| `--network none`: "completely isolate the networking stack … only the loopback device is created" | https://docs.docker.com/engine/network/drivers/none/ (docker-none.png) |
| LIBREOFFICE_ENABLE_MACROS: "Macros run code inside the container: enable it only for trusted documents" | https://gotenberg.dev/docs/configuration (gb-macros.png) |
| LIBREOFFICE_DENY_PRIVATE_IPS: reject requests to loopback, RFC1918, link-local, unique-local; "Enable on deployments that accept untrusted documents"; Default: false | same (gb-deny-private.png; default read from the page 2026-11-25) |
| Gotenberg ≥ 8.34.0 | Lesson 4.1 sources (GHSA-2mrg-35hw-x3x9, OSV) |
| Mitigations: avoid rendering links or images to untrusted domains; Content Security Policies; no automatic tool invocation of sensitive operations; output encoding | https://arxiv.org/pdf/2412.06090 p. 3 §III.I (tnai-mitigations.png), CC BY 4.0 |
| Table 7 P(egress): system prompt 0.667, delimiter tags 1.000, both 0.567, domain allowlist 0.000, redirect detection 0.000 | https://arxiv.org/html/2602.22450 Table 7 (se-table7.png), CC BY 4.0; calculations.json |
| network-layer checks "run at tool execution time, they do not depend on the model's ability to follow security instructions" | same §6 (se-network.png) |
| Allow-lists in practice: compromised legitimate domains, subdomain takeovers, open redirects | same, discussion (read 2026-11-25) |

Ours (labelled): the eight-layer list; JSON-only output format; sandbox checklist (non-root, read-only, no secrets, limits); docker example command; layer-by-layer replay.

## Media credits
Exact-passage captures of cheatsheetseries.owasp.org, docs.docker.com and gotenberg.dev; paper excerpts from arXiv 2602.22450 (Silent Egress, CC BY 4.0) and arXiv 2412.06090 (Trust No AI, CC BY 4.0); source credits on screen.
