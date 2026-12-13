import { LRUCache } from "lru-cache";

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const cache = new LRUCache<string, RateLimitBucket>({
  max: 5000,
  ttl: 60_000,
});

export function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  return "unknown";
}

export function checkRateLimit(params: {
  key: string;
  limit: number;
  windowMs?: number;
}): RateLimitResult {
  const windowMs = params.windowMs ?? 60_000;
  const now = Date.now();
  const existing = cache.get(params.key);

  if (!existing || existing.resetAt <= now) {
    cache.set(
      params.key,
      { count: 1, resetAt: now + windowMs },
      { ttl: windowMs }
    );
    return {
      allowed: true,
      remaining: Math.max(0, params.limit - 1),
      retryAfterSeconds: 0,
    };
  }

  if (existing.count >= params.limit) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((existing.resetAt - now) / 1000)
    );
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  existing.count += 1;
  const remainingTtl = Math.max(1000, existing.resetAt - now);
  cache.set(params.key, existing, { ttl: remainingTtl });

  return {
    allowed: true,
    remaining: Math.max(0, params.limit - existing.count),
    retryAfterSeconds: 0,
  };
}
