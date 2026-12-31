import test from "node:test";
import assert from "node:assert/strict";
import { validateDomain, parseTarget } from "../src/target.mjs";
import { isPublicAddress, assertAllPublicAddresses } from "../src/safety.mjs";

test("normalizes explicit public DNS names", () => {
  assert.equal(validateDomain("EXAMPLE.COM."), "example.com");
  assert.deepEqual(parseTarget("https://example.com:8443/path"), { hostname: "example.com", port: 8443 });
  assert.deepEqual(parseTarget("example.com", { port: 9443 }), { hostname: "example.com", port: 9443 });
});

test("rejects IP literals, credentials, local and malformed targets", () => {
  for (const value of ["127.0.0.1", "localhost", "db.local", "host.internal", "host.test", "https://user:pass@example.com", "http://example.com"]) {
    assert.throws(() => validateDomain(value));
  }
  assert.throws(() => validateDomain("bad_domain.example.com"));
  assert.throws(() => parseTarget("http://example.com"), /HTTPS/);
  assert.throws(() => parseTarget("example.com", { port: 70000 }), /Port must be/);
});

test("blocks private, loopback, link-local, documentation and mapped addresses", () => {
  for (const address of ["10.0.0.1", "172.20.1.1", "192.168.1.1", "127.0.0.1", "169.254.1.1", "100.64.0.1", "192.0.2.1", "::1", "fc00::1", "fe80::1", "::ffff:127.0.0.1"]) {
    assert.equal(isPublicAddress(address), false, address);
  }
  assert.equal(isPublicAddress("8.8.8.8"), true);
  assert.throws(() => assertAllPublicAddresses([{ address: "8.8.8.8" }, { address: "127.0.0.1" }]), /not publicly routable/);
});

test("rejects empty DNS result lists", () => {
  assert.throws(() => assertAllPublicAddresses([]), /did not resolve/);
});
