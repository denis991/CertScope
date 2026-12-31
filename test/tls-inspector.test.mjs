import test from "node:test";
import assert from "node:assert/strict";
import { inspectTls } from "../src/tls-inspector.mjs";

test("rejects private DNS answers before opening a TLS connection", async () => {
  let connected = false;
  await assert.rejects(() => inspectTls("public.example.com", {
    resolver: async () => [{ address: "127.0.0.1", family: 4 }],
    connect: () => { connected = true; throw new Error("must not connect"); }
  }), /not publicly routable/);
  assert.equal(connected, false);
});

test("rejects missing or invalid timeout and port settings", async () => {
  await assert.rejects(() => inspectTls("example.com", { port: 70000 }), /Port must be/);
  await assert.rejects(() => inspectTls("example.com", { timeoutMs: 100 }), /Timeout must be/);
});

test("connects only to the prevalidated address and reports unknown dates honestly", async () => {
  const { EventEmitter } = await import("node:events");
  let connectionOptions;
  class FakeSocket extends EventEmitter {
    setTimeout() {}
    getPeerCertificate() {
      return {
        subject: { CN: "example.com" },
        subjectaltname: "DNS:example.com",
        valid_from: "not-a-date",
        valid_to: "also-not-a-date",
        fingerprint256: "AA:BB"
      };
    }
    getProtocol() { return "TLSv1.3"; }
    getCipher() { return { name: "TLS_AES_128_GCM_SHA256" }; }
    end() {}
    destroy() {}
  }
  const socket = new FakeSocket();
  const resultPromise = inspectTls("example.com", {
    resolver: async () => [{ address: "8.8.8.8", family: 4 }],
    connect: options => {
      connectionOptions = options;
      queueMicrotask(() => socket.emit("secureConnect"));
      return socket;
    }
  });
  const result = await resultPromise;
  assert.equal(connectionOptions.host, "8.8.8.8");
  assert.equal(connectionOptions.servername, "example.com");
  assert.equal(result.tls.dateStatus, "unknown");
  assert.equal(result.tls.hostnameMatches, true);
});
