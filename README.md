<div align="center">

# CertScope

**Understand what a domain actually exposes over DNS, TLS, and HTTP.**

A focused inspection toolkit for public domain configuration, with timestamped observations and evidence-backed security findings.

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Project status](https://img.shields.io/badge/status-documentation--first-lightgrey)

English · Russian (planned) · Spanish (planned) · Korean (planned) · Japanese (planned) · Chinese (planned)

</div>

---

## Why CertScope?

A website can load successfully while its certificate is close to expiry, its trust chain is incomplete, or important HTTP security policies are missing. DNS, TLS, and HTTP observations are often collected by separate tools, making it harder to review a domain's configuration in one place.

CertScope is designed to collect a bounded set of public-domain observations and present them with enough context to explain what was checked and when.

## What it is designed to inspect

| Area | Planned observations |
|---|---|
| DNS | Selected records, DNSSEC-related signals, and resolver context |
| TLS | Negotiated protocol and certificate-chain details |
| Certificates | Subject names, subject alternative names, issuer, and validity period |
| HTTP | Redirect behavior and selected security response headers |
| Reporting | Timestamped JSON and human-readable findings |

The tool should distinguish raw observations from assessments. A missing header or a certificate property is evidence; the interpretation and its limitations must be stated separately.

## How an inspection should work

1. **Validate** an explicitly supplied public domain target.
2. **Resolve** the target and apply the network safety policy.
3. **Collect** bounded DNS, TLS, and HTTP observations.
4. **Assess** the observations using documented checks.
5. **Report** findings with timestamps, network context, and limitations.

## Architecture boundaries

| Component | Responsibility |
|---|---|
| Target policy | Validate and normalize public domain targets |
| DNS probe | Query selected records and record resolver context |
| TLS probe | Inspect negotiated protocol and certificate chain |
| HTTP probe | Record bounded redirects and selected response headers |
| Assessment engine | Apply explicit checks to collected observations |
| Evidence model and reporters | Preserve context and produce readable/JSON results |

Each probe should be independently testable. The assessment layer should consume collected evidence rather than performing additional network requests.

## Network safety is part of the product

CertScope is intended for non-intrusive inspection of explicitly supplied public domains. It is not a penetration-testing or exploitation tool.

The implementation must block loopback, private, link-local, and other prohibited address ranges. It must re-check addresses after DNS resolution and redirects, and enforce timeouts, redirect limits, response-size limits, and request-rate bounds. These controls are required before the network probes are considered usable.

Network observations can vary by resolver, region, server, and time. A report is a record of what the tool observed in a particular context—not a guarantee that a domain is secure.

## Project status

<badge color="warning">Documentation-first</badge>

The repository currently contains planning documents and a source placeholder. There is no network probe implementation, package manifest, executable command, or CI workflow yet.

The first implementation milestone is bounded TLS certificate inspection with explicit public-target and private-network protections. No run commands are published until the implementation and its safety checks exist.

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
    └── .gitkeep
```

See [the architecture proposal](docs/ARCHITECTURE.md) for the planned probe boundaries and network policy.

## Documentation

- [Documentation index](docs/README.md)
- [Product brief and MVP](docs/PRODUCT.md)
- [Architecture proposal](docs/ARCHITECTURE.md)
- [Development workflow](docs/DEVELOPMENT.md)

## Contributing

Contributions should preserve bounded, non-intrusive inspection. Include the target conditions, observed network context, and validation performed when reporting probe behavior. Do not submit changes that bypass the target safety policy.

## License

CertScope is released under the [MIT License](LICENSE).
