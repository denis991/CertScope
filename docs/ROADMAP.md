# Project roadmap — CertScope

**Repository:** [denis991/CertScope](https://github.com/denis991/CertScope)  
**Current stage:** Documentation-first design. No DNS, TLS, or HTTP probes are committed.

## Product goal

Inspect explicitly supplied public domains and turn DNS, TLS, certificate, and HTTP security observations into timestamped reports with clear limits.

## Roadmap

### P0 — Define the network safety boundary

- Accept domain names, not arbitrary URLs, as the initial target format.
- Normalize internationalized names and reject malformed input.
- Resolve targets and block loopback, private, link-local, multicast, and other prohibited IPv4/IPv6 ranges.
- Revalidate addresses at the connection boundary and after any redirect.
- Set hard timeouts, redirect limits, response-size limits, and request-rate bounds.

**Exit criteria:** network policy is documented and fixture tests prove prohibited addresses cannot reach a probe.

### P1 — Implement bounded TLS inspection

- Connect only to an allowed public hostname.
- Record negotiated protocol, peer certificate, issuer, subject names/SANs, validity, and available chain details.
- Preserve DNS result and observation timestamp for context.
- Return structured errors for timeout, handshake failure, and malformed/incomplete chains.

**Exit criteria:** local test certificates cover valid, expired, mismatched-name, and incomplete-chain cases; tests cover private-target rejection.

### P1 — Add DNS and HTTP probes

- Query selected DNS record types and record resolver context.
- Add DNSSEC-related signals without claiming full DNS security from partial observations.
- Inspect bounded HTTP redirects and selected security headers.
- Keep the assessment logic separate from network collection.

**Exit criteria:** each probe is independently testable and emits normalized observations with source/time context.

### P1 — Evidence model and reports

- Separate raw observation, assessment, severity, and explanation.
- Include evidence behind every finding and state what could not be verified.
- Generate stable JSON and a human-readable report.
- Record tool version and inspection context.

**Exit criteria:** the same captured observations produce deterministic reports and every assessment can be traced to evidence.

### P2 — Operational workflow

- Add a CLI for an explicit list of authorized public domains.
- Add safe retries and concurrency limits.
- Add CI checks for pure assessment logic and network-safety boundaries.
- Add repeatable local fixtures and documentation for the supported checks.

## Non-goals

- No exploit scanner or penetration-testing framework.
- No credential guessing.
- No arbitrary private-network scanning.
- No guarantee that a domain is secure.

## Next execution milestone

Implement a bounded TLS certificate inspection path with explicit public-target and private-network protections before expanding to DNS and HTTP checks.
