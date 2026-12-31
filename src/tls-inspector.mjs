import dns from "node:dns/promises";
import tls from "node:tls";
import { validateDomain } from "./target.mjs";
import { assertAllPublicAddresses } from "./safety.mjs";
import { CertScopeError } from "./errors.mjs";

function withTimeout(promise, timeoutMs, code) {
  let timer;
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(new CertScopeError("DNS lookup timed out.", code)), timeoutMs);
      timer.unref?.();
    })
  ]).finally(() => clearTimeout(timer));
}

function connectTls({ address, family, hostname, port, timeoutMs, connect }) {
  return new Promise((resolve, reject) => {
    const socket = connect({
      host: address,
      family,
      port,
      servername: hostname,
      rejectUnauthorized: false,
      minVersion: "TLSv1.2"
    });
    const onError = error => {
      socket.destroy();
      reject(new CertScopeError(`TLS connection failed: ${error.message}`, "TLS_CONNECTION_FAILED", { cause: error }));
    };
    socket.setTimeout(timeoutMs, () => onError(new Error("TLS connection timed out.")));
    socket.once("error", onError);
    socket.once("secureConnect", () => {
      socket.removeListener("error", onError);
      socket.setTimeout(0);
      resolve(socket);
    });
  });
}

export async function inspectTls(input, {
  port = 443,
  timeoutMs = 5000,
  resolver = dns.lookup,
  connect = tls.connect
} = {}) {
  const hostname = validateDomain(input);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new CertScopeError("Port must be between 1 and 65535.", "INVALID_PORT");
  if (!Number.isInteger(timeoutMs) || timeoutMs < 500 || timeoutMs > 30000) throw new CertScopeError("Timeout must be between 500 and 30000 ms.", "INVALID_TIMEOUT");

  let addresses;
  try {
    addresses = await withTimeout(resolver(hostname, { all: true, verbatim: true }), timeoutMs, "DNS_TIMEOUT");
  } catch (error) {
    if (error instanceof CertScopeError) throw error;
    throw new CertScopeError(`DNS lookup failed: ${error.message}`, "DNS_LOOKUP_FAILED", { cause: error });
  }
  assertAllPublicAddresses(addresses);

  // Connect directly to the checked IP to avoid a second DNS lookup between validation and TLS.
  const chosen = [...addresses].sort((a, b) => a.family - b.family || a.address.localeCompare(b.address))[0];
  const socket = await connectTls({ address: chosen.address, family: chosen.family, hostname, port, timeoutMs, connect });
  try {
    const certificate = socket.getPeerCertificate(true);
    if (!certificate || Object.keys(certificate).length === 0) throw new CertScopeError("The server did not provide a peer certificate.", "CERTIFICATE_MISSING");
    const hostnameError = tls.checkServerIdentity(hostname, certificate);
    const now = Date.now();
    const validFrom = Date.parse(certificate.valid_from);
    const validTo = Date.parse(certificate.valid_to);
    const dateStatus = !Number.isFinite(validFrom) || !Number.isFinite(validTo)
      ? "unknown"
      : now < validFrom ? "not_yet_valid" : now > validTo ? "expired" : "within_validity_period";
    return {
      format: "certscope-tls-observation",
      version: 1,
      observedAt: new Date().toISOString(),
      target: { hostname, port, resolvedAddress: chosen.address },
      tls: {
        protocol: socket.getProtocol(),
        cipher: socket.getCipher()?.name ?? null,
        certificate: {
          subject: certificate.subject ?? null,
          issuer: certificate.issuer ?? null,
          subjectAlternativeName: certificate.subjectaltname ?? null,
          validFrom: certificate.valid_from ?? null,
          validTo: certificate.valid_to ?? null,
          fingerprint256: certificate.fingerprint256 ?? null,
          serialNumber: certificate.serialNumber ?? null
        },
        hostnameMatches: !hostnameError,
        hostnameError: hostnameError?.message ?? null,
        dateStatus,
        chainValidation: "not_performed"
      },
      limitations: [
        "This observation inspects one resolved public address only.",
        "Certificate chain trust validation is not performed by this MVP.",
        "A TLS observation is evidence at one time and does not certify the domain as secure."
      ]
    };
  } finally {
    socket.end();
    socket.destroy();
  }
}
