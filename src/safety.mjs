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
  ["::", 128], ["::1", 128],
  ["64:ff9b:1::", 48], ["100::", 64], ["2001:db8::", 32],
  ["2002::", 16], ["fc00::", 7], ["fe80::", 10], ["ff00::", 8]
];
for (const [subnet, mask] of ipv4Ranges) blocked.addSubnet(subnet, mask, "ipv4");
for (const [subnet, mask] of ipv6Ranges) blocked.addSubnet(subnet, mask, "ipv6");

function ipv4FromMappedIpv6(address) {
  const value = address.toLowerCase().split("%", 1)[0];
  const dotted = /^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/.exec(value);
  if (dotted) return dotted[1];
  const hex = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(value);
  if (!hex) return null;
  const high = Number.parseInt(hex[1], 16);
  const low = Number.parseInt(hex[2], 16);
  return [
    (high >> 8) & 255, high & 255, (low >> 8) & 255, low & 255
  ].join(".");
}

export function isPublicAddress(address) {
  const family = isIP(address);
  if (family === 4) return !blocked.check(address, "ipv4");
  if (family === 6) {
    const mapped = ipv4FromMappedIpv6(address);
    if (mapped) return !blocked.check(mapped, "ipv4");
    return !blocked.check(address, "ipv6");
  }
  return false;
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
