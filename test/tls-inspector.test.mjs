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
