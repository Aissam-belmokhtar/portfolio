"use server";

import type { RateLimitEntry } from "@/app/types/api";

// In-memory store for rate limiting (resets on server restart)
// For production with multiple servers, use Redis instead
const rateLimitStore = new Map<string, RateLimitEntry>();

const RATE_LIMIT = parseInt(process.env.RATE_LIMIT || "5");
const WINDOW_MS = 60 * 60 * 1000; // 1 hour

export async function checkRateLimit(ip: string): Promise<{ allowed: boolean; remaining: number }> {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  // Clean up expired entries periodically
  if (entry && entry.resetTime < now) {
    rateLimitStore.delete(ip);
  }

  if (!entry || entry.resetTime < now) {
    // First request or window expired
    rateLimitStore.set(ip, {
      count: 1,
      resetTime: now + WINDOW_MS,
    });
    return { allowed: true, remaining: RATE_LIMIT - 1 };
  }

  if (entry.count >= RATE_LIMIT) {
    return { allowed: false, remaining: 0 };
  }

  entry.count += 1;
  return { allowed: true, remaining: RATE_LIMIT - entry.count };
}

export async function getRateLimitResetTime(ip: string): number {
  const entry = rateLimitStore.get(ip);
  return entry ? entry.resetTime : 0;
}
