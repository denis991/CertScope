# CertScope

> Inspect the security posture of internet-facing domains.

CertScope is a domain configuration inspection toolkit focused on TLS certificates, DNS security signals, and HTTP security policies. It aims to turn scattered network observations into timestamped, evidence-backed reports.

[Product brief](docs/PRODUCT.md) · [Architecture](docs/ARCHITECTURE.md) · [Development guide](docs/DEVELOPMENT.md)

## Project status

**Early development — documentation and project boundaries are being established.**

The capabilities described here define the intended direction and initial MVP. They are not claims that those features are already implemented.

## Why CertScope exists

A domain can appear online while still having expired or misconfigured certificates, incomplete trust chains, weak TLS settings, or missing security policies. Findings are often scattered across separate tools.

## Planned capabilities

- Inspect TLS certificate validity and chain details.
- Report subject names, SANs, issuer, and expiration.
- Check selected DNS records and DNSSEC-related signals.
- Inspect HTTP security headers and redirect behavior.
- Produce evidence-backed JSON and Markdown reports.

## Design principles

- Evidence over assumptions: include the observations supporting each finding.
- Safe by default: restrict targets, bound network operations, and prevent internal-network access.
- Explicit limitations: distinguish observations from conclusions and security guarantees.
- Reproducibility: record timestamps and relevant network context.

## Repository layout

```text
CertScope/
├── README.md
├── LICENSE
├── docs/
│   ├── README.md
│   ├── PRODUCT.md
│   ├── ARCHITECTURE.md
│   └── DEVELOPMENT.md
└── src/
    └── (implementation)
```

The repository starts documentation-first. Source modules and runnable commands will be added with the first implementation milestone.

## Getting started

There is no runnable application yet. See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for the planned toolchain and implementation workflow. Verified install and run commands will be added with the executable baseline.

## License

This project is licensed under the [MIT License](LICENSE).
