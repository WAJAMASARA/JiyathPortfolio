import crypto from "crypto";

/**
 * Server-only cryptographic helpers for the gamified CV unlock gate.
 *
 * Security design:
 * - Signed challenge & download tokens use HMAC-SHA256 with timing-safe comparison.
 * - Download tokens expire quickly (default 2 minutes) and are single-use (nonce tracked).
 * - Sliding-window in-memory rate limiter protects puzzle & download routes against abuse.
 *   (Note: In multi-instance serverless deployments, pair with Redis/Upstash for global limits.)
 */

const EPHEMERAL_FALLBACK_KEY = crypto.randomBytes(32).toString("hex");

function getSigningSecret(): string {
  const configured = process.env.CV_TOKEN_SECRET?.trim();
  if (configured && configured.length >= 24) {
    return configured;
  }
  if (process.env.NODE_ENV === "production") {
    console.warn(
      "[security] CV_TOKEN_SECRET is missing or <24 chars; falling back to per-instance ephemeral secret. Set CV_TOKEN_SECRET in your environment for stable verification across serverless instances."
    );
  }
  return EPHEMERAL_FALLBACK_KEY;
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/g, "");
}

function base64UrlDecode(input: string): string {
  const padded = input.replaceAll("-", "+").replaceAll("_", "/");
  const mod = padded.length % 4;
  const suffix = mod === 0 ? "" : "=".repeat(4 - mod);
  return Buffer.from(`${padded}${suffix}`, "base64").toString("utf8");
}

function hmacSign(payloadB64: string): string {
  return base64UrlEncode(
    crypto.createHmac("sha256", getSigningSecret()).update(payloadB64).digest()
  );
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export interface SignedPayload<T extends object> {
  data: T;
  exp: number;
  nonce: string;
}

export function createSignedToken<T extends object>(
  data: T,
  ttlSeconds: number
): string {
  const envelope: SignedPayload<T> = {
    data,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
    nonce: crypto.randomBytes(16).toString("hex"),
  };
  const payloadB64 = base64UrlEncode(JSON.stringify(envelope));
  const sig = hmacSign(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifySignedToken<T extends object>(
  token: string
): SignedPayload<T> | null {
  if (!token || typeof token !== "string" || token.length > 2048) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payloadB64, providedSig] = parts;
  if (!payloadB64 || !providedSig) return null;

  const expectedSig = hmacSign(payloadB64);
  if (!safeEqual(providedSig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(base64UrlDecode(payloadB64)) as SignedPayload<T>;
    if (
      !parsed ||
      typeof parsed.exp !== "number" ||
      typeof parsed.nonce !== "string" ||
      !parsed.data
    ) {
      return null;
    }
    if (Math.floor(Date.now() / 1000) > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

// Single-use nonce tracker (auto-pruned)
const usedNonces = new Map<string, number>();

export function consumeNonce(nonce: string, expUnix: number): boolean {
  const now = Math.floor(Date.now() / 1000);
  if (usedNonces.size > 1000) {
    for (const [key, expiresAt] of usedNonces.entries()) {
      if (expiresAt < now) usedNonces.delete(key);
    }
  }
  if (usedNonces.has(nonce)) {
    return false;
  }
  usedNonces.set(nonce, expUnix);
  return true;
}

// Lightweight per-IP sliding-window rate limiter
interface RateBucket {
  timestamps: number[];
}

const rateBuckets = new Map<string, RateBucket>();

export function checkRateLimit(
  identifier: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - windowMs;

  if (rateBuckets.size > 2000) {
    for (const [key, bucket] of rateBuckets.entries()) {
      const recent = bucket.timestamps.filter((t) => t > cutoff);
      if (recent.length === 0) rateBuckets.delete(key);
      else bucket.timestamps = recent;
    }
  }

  const bucket = rateBuckets.get(identifier) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((t) => t > cutoff);

  if (bucket.timestamps.length >= maxRequests) {
    const oldest = bucket.timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    rateBuckets.set(identifier, bucket);
    return { allowed: false, retryAfterSec };
  }

  bucket.timestamps.push(now);
  rateBuckets.set(identifier, bucket);
  return { allowed: true, retryAfterSec: 0 };
}

export function getClientIdentifier(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp.slice(0, 64);
  }
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  return "unknown-client";
}
