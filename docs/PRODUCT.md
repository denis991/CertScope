# Product brief

## Summary
CertScope is a domain configuration inspection toolkit focused on TLS certificates, DNS security signals, and HTTP security policies.

## Problem
A domain can appear online while still having expired or misconfigured certificates, incomplete trust chains, weak TLS settings, or missing security policies. Findings are often scattered across separate tools.

## Intended users
- Web and platform engineers
- Security engineers
- Operators responsible for domain configuration

## MVP
- Inspect TLS certificate validity and chain details.
- Report subject names, SANs, issuer, and expiration.
- Check selected DNS records and DNSSEC-related signals.
- Inspect HTTP security headers and redirect behavior.
- Produce evidence-backed JSON and Markdown reports.

## Non-goals
- An exploit scanner or penetration-testing framework.
- A guarantee that a domain is secure.
- A hosted continuous-monitoring service.
- Scanning targets without authorization.

## Acceptance criteria
- Inputs are validated and probes have bounded timeouts.
- Reports include observation time and relevant network context.
- Findings link to explicit observations and explain limitations.
- Redirects, DNS lookups, and resource use are bounded.
- The documented workflow is reproducible and tested.
