<div align="center">
  <img src="docs/images/certscope-mark.svg" width="96" height="96" alt="CertScope mark">

  # CertScope

  **See what a public domain reveals about its security configuration.**

  Inspect DNS, TLS certificates, and HTTP security policies through bounded, evidence-backed checks.

  [English](README.md) · Translations planned: Русский · Español · 한국어 · 日本語 · 中文

  [![Project brief](https://img.shields.io/badge/Explore-Product%20brief-f0b65c?style=for-the-badge&labelColor=131619)](docs/PRODUCT.md)
  [![MIT License](https://img.shields.io/badge/License-MIT-4e49ff?style=for-the-badge&labelColor=131619)](LICENSE)
  ![Status](https://img.shields.io/badge/Stage-Design%20phase-687782?style=for-the-badge&labelColor=131619)

  ![DNS inspection](https://img.shields.io/badge/DNS-Inspection-f0b65c)
  ![TLS inspection](https://img.shields.io/badge/TLS-Certificates-f0b65c)
  ![HTTP security](https://img.shields.io/badge/HTTP-Security%20headers-f0b65c)
</div>

![CertScope planned workflow](docs/images/certscope-workflow.svg)

<p align="center"><sub>Product workflow concept — not a screenshot of a running application.</sub></p>

## What you get

| DNS | TLS | HTTP |
| --- | --- | --- |
| Review selected records and DNS security signals with resolver context. | Inspect the negotiated connection and certificate-chain details. | Check redirect behavior and selected security response headers. |

CertScope is designed to bring a focused set of public-domain observations into one report. Each result should say what was checked, when it was checked, and which conditions can affect the observation.

- **Certificate details** include subject names, subject alternative names, issuer, and validity period.
- **DNS observations** cover selected records and DNSSEC-related signals.
- **HTTP checks** inspect redirects and security headers without attempting exploitation.
- **Timestamped evidence** helps distinguish a measured result from a general claim about a domain.
- **Readable and JSON reports** are planned for both manual review and automation.

## How an inspection works

1. **Validate** the explicitly supplied public domain.
2. **Resolve** the target and apply the network safety policy.
3. **Inspect** DNS data and the TLS certificate chain.
4. **Request** the HTTP resource and record bounded redirect and header information.
5. **Report** the observations, assessment, timestamp, and limitations.

Each probe should be independently testable. The assessment layer should consume collected evidence rather than perform hidden network requests.

## Quick start

CertScope is in the design phase. The repository does not yet contain network probes, a package manifest, or an inspection command.

To explore the project:

```bash
git clone https://github.com/denis991/CertScope.git
cd CertScope
```

| Command | What it does |
| --- | --- |
| `git clone` | Downloads the product and architecture documentation. |
| `cd CertScope` | Opens the repository locally. |

No target-scanning command is published yet. The first implementation milestone is bounded TLS certificate inspection with explicit public-target and private-network protections.

## Network safety

CertScope is intended for non-intrusive inspection of explicitly supplied public domains. It is not a penetration-testing framework, exploit scanner, or credential-guessing tool.

The implementation must block loopback, private, link-local, and other prohibited address ranges. It must re-check addresses after DNS resolution and redirects, and enforce bounded timeouts, redirect counts, response sizes, and request rates.

DNS and network observations vary by resolver, region, server, and time. A report records what the tool observed in a specific context; it is not a guarantee that a domain is secure.

## Develop

The proposed components keep target policy, individual probes, assessment, and reporting separate:

| Component | Responsibility |
| --- | --- |
| Target policy | Validate and normalize explicitly supplied public domains. |
| DNS probe | Query selected records and record resolver context. |
| TLS probe | Inspect negotiated protocol and certificate-chain observations. |
| HTTP probe | Record bounded redirects and selected response headers. |
| Assessment engine | Apply documented checks to collected observations. |
| Evidence model and reporters | Preserve context and produce readable and JSON reports. |

Current repository layout:

```text
CertScope/
├── README.md
├── LICENSE
├── docs/
│   ├── images/
│   │   ├── certscope-mark.svg
│   │   └── certscope-workflow.svg
│   ├── README.md
│   ├── PRODUCT.md
│   ├── ARCHITECTURE.md
│   └── DEVELOPMENT.md
└── src/
    └── .gitkeep
```

The target safety policy is a prerequisite for network probes, not an optional feature to add later.

## Project boundaries

CertScope provides bounded observations, not a security certification. It will not exploit services, guess credentials, scan arbitrary private networks, or claim that a domain is secure based on a limited set of checks.

## Documentation

- [Product brief and MVP](docs/PRODUCT.md)
- [Project roadmap](docs/ROADMAP.md)
- [Architecture proposal](docs/ARCHITECTURE.md)
- [Development guide](docs/DEVELOPMENT.md)
- [Documentation index](docs/README.md)

## Contributing

Contributions should preserve the non-intrusive target policy. When reporting an issue, include the domain conditions, observation time, resolver or network context where relevant, and the validation performed. Do not include private target details or credentials.

## License

CertScope is released under the [MIT License](LICENSE).
