export function toMarkdownReport(observation) {
  const cert = observation.tls.certificate;
  return [
    "# CertScope TLS observation",
    "",
    `- Observed at: ${observation.observedAt}`,
    `- Target: ${observation.target.hostname}:${observation.target.port}`,
    `- Resolved address: ${observation.target.resolvedAddress}`,
    `- TLS protocol: ${observation.tls.protocol ?? "unknown"}`,
    `- Cipher: ${observation.tls.cipher ?? "unknown"}`,
    `- Hostname matches certificate: ${observation.tls.hostnameMatches}`,
    `- Certificate dates: ${observation.tls.dateStatus}`,
    `- Subject: ${cert.subject ? JSON.stringify(cert.subject) : "unknown"}`,
    `- Issuer: ${cert.issuer ? JSON.stringify(cert.issuer) : "unknown"}`,
    `- Valid until: ${cert.validTo ?? "unknown"}`,
    "",
    "## Limitations",
    ...observation.limitations.map(item => `- ${item}`),
    ""
  ].join("\n");
}
