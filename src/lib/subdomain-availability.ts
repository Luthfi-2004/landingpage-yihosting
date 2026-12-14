import dns from "node:dns/promises";
import { LRUCache } from "lru-cache";
import { prisma } from "@/lib/prisma";
import {
  SYSTEM_SUBDOMAIN_BLACKLIST,
  validateSubdomainName,
} from "@/lib/validations";

const DNS_CACHE_TTL_MS = 30_000;
const DNS_TIMEOUT_MS = 1_500;

const dnsExistsCache = new LRUCache<string, boolean>({
  max: 1000,
  ttl: DNS_CACHE_TTL_MS,
});

export type SubdomainUnavailableReason =
  | "invalid"
  | "reserved"
  | "database"
  | "dns";

export type SubdomainAvailabilityResult =
  | {
      available: true;
      status: 200;
      subdomain: string;
      domainName: string;
      message: string;
    }
  | {
      available: false;
      status: 400 | 409;
      reason: SubdomainUnavailableReason;
      subdomain: string;
      domainName: string;
      error: string;
    };

function getEnvReservedSubdomains(): Set<string> {
  const raw = process.env.RESERVED_SUBDOMAINS ?? "";
  const items = raw
    .split(",")
    .map((part) => part.trim().toLowerCase().replace(/^["']|["']$/g, ""))
    .filter(Boolean);

  return new Set(items);
}

async function resolveDnsWithTimeout(
  domainName: string
): Promise<"exists" | "not_found" | "indeterminate"> {
  const cached = dnsExistsCache.get(domainName);
  if (typeof cached === "boolean") {
    return cached ? "exists" : "not_found";
  }

  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  const lookupPromise = Promise.allSettled([
    dns.resolve4(domainName),
    dns.resolve6(domainName),
    dns.resolveCname(domainName),
  ]).then((results) => {
    const hasRecords = results.some(
      (result) => result.status === "fulfilled" && result.value.length > 0
    );
    if (hasRecords) {
      return "exists" as const;
    }

    const negativeCodes = new Set(["ENOTFOUND", "ENODATA"]);
    const hasDefinitiveMiss = results.some(
      (result) =>
        result.status === "rejected" &&
        typeof (result.reason as { code?: unknown })?.code === "string" &&
        negativeCodes.has((result.reason as { code: string }).code)
    );

    return hasDefinitiveMiss
      ? ("not_found" as const)
      : ("indeterminate" as const);
  });

  const timeoutPromise = new Promise<"indeterminate">((resolve) => {
    timeoutId = setTimeout(() => resolve("indeterminate"), DNS_TIMEOUT_MS);
  });

  try {
    const outcome = await Promise.race([lookupPromise, timeoutPromise]);
    if (outcome === "exists") {
      dnsExistsCache.set(domainName, true);
    } else if (outcome === "not_found") {
      dnsExistsCache.set(domainName, false);
    }
    return outcome;
  } catch {
    return "indeterminate";
  } finally {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
  }
}

export async function checkSubdomainAvailability(
  rawInput: string
): Promise<SubdomainAvailabilityResult> {
  const validation = validateSubdomainName(rawInput);

  if (!validation.ok) {
    const normalized = rawInput.trim().toLowerCase();
    const isBuiltInReserved = SYSTEM_SUBDOMAIN_BLACKLIST.has(normalized);
    return {
      available: false,
      status: 400,
      reason: isBuiltInReserved ? "reserved" : "invalid",
      subdomain: normalized,
      domainName: "",
      error: validation.error,
    };
  }

  const envReserved = getEnvReservedSubdomains();
  if (envReserved.has(validation.subdomain)) {
    return {
      available: false,
      status: 400,
      reason: "reserved",
      subdomain: validation.subdomain,
      domainName: validation.fullDomain,
      error:
        "Nama subdomain ini dipesan oleh sistem Yipanel. Silakan pilih nama lain.",
    };
  }

  const now = new Date();
  const existingOrder = await prisma.yipanelOrder.findFirst({
    where: {
      domainName: validation.fullDomain,
      OR: [
        { paymentStatus: "PAID" },
        { paymentStatus: "UNPAID", expiresAt: { gt: now } },
      ],
    },
    select: { id: true },
  });

  if (existingOrder) {
    return {
      available: false,
      status: 409,
      reason: "database",
      subdomain: validation.subdomain,
      domainName: validation.fullDomain,
      error: `${validation.fullDomain} sudah terpakai atau sedang dipesan pelanggan lain.`,
    };
  }

  const dnsOutcome = await resolveDnsWithTimeout(validation.fullDomain);
  if (dnsOutcome === "exists") {
    return {
      available: false,
      status: 409,
      reason: "dns",
      subdomain: validation.subdomain,
      domainName: validation.fullDomain,
      error: `${validation.fullDomain} sudah terdaftar dan aktif digunakan. Silakan pilih nama lain.`,
    };
  }

  return {
    available: true,
    status: 200,
    subdomain: validation.subdomain,
    domainName: validation.fullDomain,
    message: `Tersedia! ${validation.fullDomain} siap digunakan`,
  };
}
