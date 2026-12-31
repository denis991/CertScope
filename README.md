<div align="center">
  <img src="docs/images/certscope-mark.svg" width="96" height="96" alt="CertScope mark">

  # CertScope

  **Inspect public-domain TLS configuration with bounded, reproducible evidence.**

  A local Node.js CLI for certificate observations and conservative target validation.

  [Product brief](docs/PRODUCT.md) · [Architecture](docs/ARCHITECTURE.md) · [Roadmap](docs/ROADMAP.md)
</div>

## Implemented in the first MVP

- Explicit public DNS hostname validation; IP literals and local/reserved suffixes are rejected.
- DNS resolution checks every returned address and blocks private, loopback, link-local, documentation, multicast, and other special-use ranges.
- TLS connects directly to the already-validated IP address to avoid a second DNS lookup after validation.
- SNI uses the original hostname; the leaf certificate is inspected for subject, issuer, SAN, validity dates, fingerprint, protocol, and cipher.
- Hostname matching is checked against the presented certificate.
- Bounded DNS/TLS timeout and port validation.
- JSON and Markdown observation reports with timestamps and explicit limitations.
- Unit tests for target and address safety.

## Quick start

Requirements: Node.js 22 or newer. The first implementation uses Node.js built-ins only.

```bash
git clone https://github.com/denis991/CertScope.git
cd CertScope
npm test
npm run check
```

Inspect one explicitly supplied public domain:

```bash
node src/cli.mjs inspect example.com
node src/cli.mjs inspect https://example.com --format md --out tls-report.md
node src/cli.mjs inspect example.com --port 8443 --timeout 8000
```

The command performs a TLS handshake against one selected public DNS address. It does not crawl subdomains or follow redirects.

## Safety model

- Every supplied target is explicit; there is no target discovery or scanning range.
- Every DNS result must be publicly routable. If any returned address is private or special-use, the target is rejected.
- The TLS socket connects to the IP address that passed validation, while preserving the original DNS name for SNI and hostname matching.
- The default timeout is bounded; custom values are limited to 500–30000 ms.
- No credentials are accepted in target URLs.

## Limitations

- This MVP inspects TLS only. DNSSEC, DNS record posture, HTTP headers, and redirect policy are not implemented yet.
- Certificate chain trust validation is not performed; the report explicitly says so.
- One DNS address is inspected per run. Results can differ by resolver, address family, region, and time.
- A TLS observation is not a security certification or proof that a domain is secure.

## Development

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for target policy and validation details.

## License

MIT. See [LICENSE](LICENSE).
