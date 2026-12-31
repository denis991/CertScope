#!/usr/bin/env node
import { writeFile } from "node:fs/promises";
import { inspectTls } from "./tls-inspector.mjs";
import { parseTarget } from "./target.mjs";
import { toMarkdownReport } from "./report.mjs";

function usage() {
  console.log(`CertScope — bounded public-domain TLS inspection

Usage:
  certscope inspect <public-domain-or-https-url> [--timeout 5000] [--format json|md] [--out file]

Only the explicitly supplied public DNS name is inspected. Private, loopback,
link-local, reserved, and special-use DNS results are rejected before connecting.
`);
}

async function main(args) {
  if (!args.length || args.includes("--help") || args.includes("-h")) return usage();
  if (args[0] !== "inspect" || !args[1]) throw new Error("Use: certscope inspect <public-domain>");
  const target = parseTarget(args[1]);
  const timeoutIndex = args.indexOf("--timeout");
  const timeoutMs = timeoutIndex >= 0 ? Number(args[timeoutIndex + 1]) : 5000;
  const formatIndex = args.indexOf("--format");
  const format = formatIndex >= 0 ? args[formatIndex + 1] : "json";
  if (!["json", "md"].includes(format)) throw new Error("--format must be json or md");
  const observation = await inspectTls(target.hostname, { port: target.port, timeoutMs });
  const output = format === "md" ? toMarkdownReport(observation) : JSON.stringify(observation, null, 2) + "\n";
  const outIndex = args.indexOf("--out");
  if (outIndex >= 0) {
    if (!args[outIndex + 1]) throw new Error("--out needs a file path");
    await writeFile(args[outIndex + 1], output, { encoding: "utf8", mode: 0o600 });
  } else process.stdout.write(output);
}

main(process.argv.slice(2)).catch(error => {
  console.error(`CertScope: ${error.message}`);
  process.exitCode = 1;
});
