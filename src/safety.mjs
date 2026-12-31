import { BlockList, isIP } from "node:net";
import { CertScopeError } from "./errors.mjs";

const blocked = new BlockList();
const ipv4Ranges = [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8],
  ["169.254.0.0", 16], ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.0.2.0", 24],
  ["192.88.99.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15], ["198.51.100.0", 24],
  ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4]
];
const ipv6Ranges = [
  ["::", 128], ["::1", 128], ["::ffff:0:0", 96], ["64:ff9b:1::", 48],
  ["100::", 64], ["2001:db8::", 32], ["2002::", 16], ["fc00::", 7],
  ["fe80::", 10], ["ff00::", 8]
];
for (const [subnet, mask] of ipv4Ranges) blocked.addSubnet(subnet, mask, "ipv4");
for (const [subnet, mask] of ipv6Ranges) blocked.addSubnet(subnet, mask, "ipv6");

export function isPublicAddress(address) {
  const family = isIP(address);
  return family !== 0 && !blocked.check(address, family === 4 ? "ipv4" : "ipv6");
}

export function assertPublicAddress(address) {
  if (!isPublicAddress(address)) {
    throw new CertScopeError(`Resolved address is not publicly routable: ${address}`, "NON_PUBLIC_ADDRESS");
  }
  return address;
}

export function assertAllPublicAddresses(records) {
  if (!Array.isArray(records) || records.length === 0) throw new CertScopeError("Target did not resolve to any address.", "DNS_NO_RESULTS");
  for (const record of records) assertPublicAddress(record.address);
  return records;
}
