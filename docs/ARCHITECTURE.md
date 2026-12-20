# Architecture proposal

## Status
Initial proposal. The repository does not yet contain the inspection implementation.

## Proposed baseline
TypeScript and Node.js, beginning with a focused CLI. Keep DNS, TLS, and HTTP probes isolated and normalize observations into a timestamped evidence model.

## Components
- **Target parser:** validates domains and normalizes input.
- **DNS probe:** queries selected records and records resolver context.
- **TLS probe:** inspects negotiated protocol and certificate chain.
- **HTTP probe:** records redirects and selected response headers.
- **Assessment engine:** evaluates explicit checks against observations.
- **Reporters:** emit JSON and human-readable findings.

## Safety boundaries
- Restrict targets to explicitly supplied public domain names.
- Prevent access to loopback, private, link-local, and other prohibited address ranges, including after DNS resolution and redirects.
- Apply bounded timeouts, redirect limits, response-size limits, and rate limits.
- Do not perform exploitation, credential guessing, or intrusive tests.
- Record observation context so results are not mistaken for universal facts.

## Risks
- Network observations vary by resolver, region, time, and server configuration.
- Unsafe URL handling can create server-side request forgery risks.
- Security checks are evidence, not a complete security certification.

## Decision records
Document changes to target policy, probe semantics, and report formats as ADRs in this directory.
