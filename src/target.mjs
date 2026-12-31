import { domainToASCII } from "node:url";
import { isIP } from "node:net";
import { CertScopeError } from "./errors.mjs";

const RESERVED_SUFFIXES = [".localhost", ".local", ".internal", ".test", ".invalid", ".example"];

export function validateDomain(input) {
  if (typeof input !== "string" || input.trim() === "") throw new CertScopeError("An explicit public domain name is required.", "TARGET_REQUIRED");
  let value = input.trim();
  if (value.includes("://")) {
    let url;
    try { url = new URL(value); } catch (error) {
      throw new CertScopeError("Target URL is invalid.", "INVALID_TARGET", { cause: error });
    }
    if (url.protocol !== "https:") throw new CertScopeError("TLS inspection requires an HTTPS URL or a bare domain name.", "UNSUPPORTED_PROTOCOL");
    if (url.username || url.password) throw new CertScopeError("Target URLs must not contain embedded credentials.", "URL_CREDENTIALS");
    value = url.hostname;
  }
  value = value.replace(/\.$/, "").toLowerCase();
  const hostname = domainToASCII(value);
  if (!hostname || isIP(hostname)) throw new CertScopeError("Target must be a DNS hostname, not an IP literal.", "IP_LITERAL");
  if (hostname.length > 253 || !hostname.includes(".")) throw new CertScopeError("A fully qualified public domain name is required.", "INVALID_DOMAIN");
  if (RESERVED_SUFFIXES.some(suffix => hostname.endsWith(suffix))) throw new CertScopeError("Local and reserved domain suffixes are not allowed.", "NON_PUBLIC_DOMAIN");
  const labels = hostname.split(".");
  if (labels.some(label => label.length < 1 || label.length > 63 || !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(label))) {
    throw new CertScopeError("Target contains an invalid DNS label.", "INVALID_DOMAIN");
  }
  return hostname;
}

export function parseTarget(input, { port: explicitPort } = {}) {
  let hostname = input;
  let port = explicitPort ?? 443;
  if (typeof input === "string" && input.includes("://")) {
    let url;
    try { url = new URL(input); } catch (error) {
      throw new CertScopeError("Target URL is invalid.", "INVALID_TARGET", { cause: error });
    }
    if (url.protocol !== "https:") throw new CertScopeError("TLS inspection requires an HTTPS URL.", "UNSUPPORTED_PROTOCOL");
    if (url.username || url.password) throw new CertScopeError("Target URLs must not contain embedded credentials.", "URL_CREDENTIALS");
    hostname = url.hostname;
    if (url.port) port = Number(url.port);
  }
  const normalizedPort = Number(port);
  if (!Number.isInteger(normalizedPort) || normalizedPort < 1 || normalizedPort > 65535) throw new CertScopeError("Port must be between 1 and 65535.", "INVALID_PORT");
  return { hostname: validateDomain(hostname), port: normalizedPort };
}
