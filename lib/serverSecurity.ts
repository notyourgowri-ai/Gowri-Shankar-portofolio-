import type { NextRequest } from "next/server";

const buckets = new Map<string, { count: number; resetAt: number }>();

export function getClientIdentifier(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "local-client"
  );
}

export function checkRateLimit(
  namespace: string,
  clientKey: string,
  windowMs: number,
  maxRequests: number
): boolean {
  const key = `${namespace}:${clientKey}`;
  const now = Date.now();
  const entry = buckets.get(key);

  if (entry && now < entry.resetAt) {
    if (entry.count >= maxRequests) {
      return false;
    }
    entry.count += 1;
    return true;
  }

  buckets.set(key, { count: 1, resetAt: now + windowMs });
  return true;
}

export function sanitizePlainText(input: unknown, maxLength: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function validateSafeHttpUrl(input: unknown, maxLength: number): {
  valid: boolean;
  value: string;
} {
  const cleaned = sanitizePlainText(input, maxLength);
  if (!cleaned) {
    return { valid: true, value: "" };
  }
  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return { valid: false, value: "" };
    }
    return { valid: true, value: parsed.toString() };
  } catch {
    return { valid: false, value: "" };
  }
}

export function hasExcessiveRepetition(text: string): boolean {
  return /(.)\1{9,}/.test(text);
}
