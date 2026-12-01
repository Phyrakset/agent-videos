# AI Voice and Smart Slides · Chapter 4 · SSRF: keeping the converter safe · concepts

Page rule: n/a. "Where" = section of `extracted/big-data-engineer-key-note.txt` + primary URL (see `research.md`). Several SSRF sources are SEARCH-ONLY: open them before narrating.

## SSRF (Server-Side Request Forgery)
- **Simple explanation:** an attacker makes YOUR server send a request to a place the attacker chooses: internal services, the cloud metadata address 169.254.169.254, or local files.
- **Why it matters:** the server can reach places the attacker cannot.
- **Where:** note §0 (meaning confirmed by the user on 2026-11-23, supervisor check pending).
- **Good visual for video:** tricking the receptionist into opening a locked office door.

## Linked resources in Office files
- **Simple explanation:** a document can link to an image instead of embedding it; LibreOffice may fetch that link during conversion.
- **Why it matters:** an "image" can point at an internal URL or file:///etc/passwd.
- **Where:** note §3.2.
- **Good visual for video:** document with a dotted line to a hidden server.

## Real case: Gotenberg CVE-2026-55229
- **Simple explanation:** Gotenberg's LibreOffice route allowed blind SSRF and local file reads via crafted documents; fixed in 8.34.0. The earlier fix blocked private IPs only in the Go code, but LibreOffice makes its own HTTP calls (libcurl).
- **Why it matters:** protect at the network level, not only in app code.
- **Where:** note §3.2 · NVD / OSV (SEARCH-ONLY).
- **Good visual for video:** two doors: the Go door locked, the LibreOffice door open.

## HTML-to-PDF renderer SSRF
- **Simple explanation:** img tags are fetched by the server; iframes work even with JavaScript off (wkhtmltopdf); some renderers accept file:// links.
- **Where:** note §3.2 · Intigriti, Black Hills (SEARCH-ONLY).
- **Good visual for video:** code card with an img tag highlighted.

## LLM output is untrusted (prompt injection → renderer)
- **Simple explanation:** hidden instructions in a message, web page or document can make the LLM emit an img/iframe/CSS url or linked image pointing inside; the renderer fetches it.
- **Why it matters:** the attacker never touches the server directly; the LLM does it for them.
- **Where:** note §3.3.
- **Good visual for video:** hidden text → LLM → slide → renderer → internal server.

## Confused deputy / LLM-mediated SSRF
- **Simple explanation:** when an "add image from URL" tool lets the LLM choose the URL, an attacker can steer it to an internal address.
- **Where:** note §3.3 · arXiv 2602.22450 (SEARCH-ONLY).
- **Good visual for video:** robot assistant holding a key.

## Data exfiltration through image URLs
- **Simple explanation:** the model is tricked into adding private data to an image URL on the attacker's site; loading the image sends the data out.
- **Where:** note §3.3 · arXiv 2412.06090 (SEARCH-ONLY).
- **Good visual for video:** URL with a secret glued to its end.

## Eight defences
- **Simple explanation:** (1) LLM outputs strict JSON only; (2) images only via an allow-list fetcher that blocks private/loopback/link-local IPs, non-http schemes and redirects; (3) renderer with no network in a sandbox; (4) macros off; (5) Gotenberg ≥ 8.34.0 with LIBREOFFICE_DENY_PRIVATE_IPS=true and allow/deny lists; (6) sanitize HTML/Markdown; (7) log and alert on outbound attempts; (8) upload limits and temp cleanup.
- **Why it matters:** together they make the attack fail even if one layer is bypassed.
- **Where:** note §3.4 (DESIGN, built from the sources). No single OWASP guideline covers this exact case.
- **Good visual for video:** 8 key-point cards, a wall around the renderer.
