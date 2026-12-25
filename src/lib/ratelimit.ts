import { redis } from "@/lib/redis";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_TRACKED_KEYS = 2000;
const memoryAttempts = new Map<string, number[]>();

export interface RateLimitResult {
  limited: boolean;
  remaining: number;
  retryAfterSeconds: number;
  source: "redis" | "memory";
}

function pruneMemory(now: number) {
  for (const [key, times] of memoryAttempts) {
    if (times.every((attempt) => now - attempt >= WINDOW_MS)) memoryAttempts.delete(key);
  }
}

function memoryRateLimit(key: string): RateLimitResult {
  const now = Date.now();
  const recent = (memoryAttempts.get(key) ?? []).filter((attempt) => now - attempt < WINDOW_MS);

  if (recent.length >= 5) {
    memoryAttempts.set(key, recent);
    const oldest = recent[0] ?? now;
    return {
      limited: true,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000)),
      source: "memory",
    };
  }

  if (!memoryAttempts.has(key) && memoryAttempts.size >= MAX_TRACKED_KEYS) {
    pruneMemory(now);
    if (memoryAttempts.size >= MAX_TRACKED_KEYS) {
      return { limited: true, remaining: 0, retryAfterSeconds: Math.ceil(WINDOW_MS / 1000), source: "memory" };
    }
  }

  recent.push(now);
  memoryAttempts.set(key, recent);
  if (memoryAttempts.size > MAX_TRACKED_KEYS) pruneMemory(now);

  return {
    limited: false,
    remaining: Math.max(0, 5 - recent.length),
    retryAfterSeconds: Math.ceil(WINDOW_MS / 1000),
    source: "memory",
  };
}

export async function checkRateLimit(key: string): Promise<RateLimitResult> {
  if (redis) {
    try {
      const redisKey = `aivized:rl:${key}`;
      const count = await redis.incr(redisKey);
      if (count === 1) await redis.expire(redisKey, Math.ceil(WINDOW_MS / 1000));
      let ttl = await redis.ttl(redisKey);
      if (ttl < 0) {
        await redis.expire(redisKey, Math.ceil(WINDOW_MS / 1000));
        ttl = Math.ceil(WINDOW_MS / 1000);
      }
      return {
        limited: count > 5,
        remaining: Math.max(0, 5 - count),
        retryAfterSeconds: ttl > 0 ? ttl : Math.ceil(WINDOW_MS / 1000),
        source: "redis",
      };
    } catch (error) {
      console.error("Redis rate limit failed; using memory fallback:", error instanceof Error ? error.message : error);
    }
  }
  return memoryRateLimit(key);
}
