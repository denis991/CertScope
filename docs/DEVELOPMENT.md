# Development guide

## Runtime

CertScope uses Node.js 22 or newer and native ESM modules. The first TLS inspector has no external runtime dependencies.

## Validate

```bash
npm test
npm run check
```

## Inspect one explicit target

```bash
node src/cli.mjs inspect example.com
node src/cli.mjs inspect https://example.com --format md --out tls-report.md
node src/cli.mjs inspect example.com --port 8443 --timeout 8000
```

## Network safety

- Accept one explicitly supplied public DNS hostname, not a CIDR range or IP literal.
- Reject local/reserved DNS suffixes.
- Resolve the hostname and reject the entire target if any answer is private, loopback, link-local, documentation, multicast, or another blocked special-use range.
- Connect directly to the checked IP address; preserve the hostname as TLS SNI and verify it against the leaf certificate.
- Use bounded DNS and socket timeouts.
- Do not follow redirects or perform HTTP requests.

## What this MVP does not validate

Certificate chain trust is not performed. DNSSEC, DNS posture, HTTP headers, redirect behavior, and subdomain discovery are not implemented. Reports are timestamped network observations, not a security certification.
