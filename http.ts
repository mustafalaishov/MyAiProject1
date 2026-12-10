import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
const hits = new Map<string, { n: number; t: number }>();
export function rateLimited(req: NextRequest, key: string, max: number, windowMs = 60_000) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const k = `${key}:${ip}`, now = Date.now(), h = hits.get(k);
  if (!h || now - h.t > windowMs) { hits.set(k, { n: 1, t: now }); return false; }
  h.n += 1;
  if (hits.size > 10_000) hits.clear();
  return h.n > max;
}
export function badOrigin(req: NextRequest) {
  const o = req.headers.get("origin"), host = req.headers.get("host");
  if (!o || !host) return true;
  try { return new URL(o).host !== host; } catch { return true; }
}
export const err = (status: number, error: string, errors?: Record<string, string>) =>
  NextResponse.json({ error, errors }, { status });
/** CSRF (Origin) + rate-limit guard for every mutating endpoint. */
export function guard(req: NextRequest, key: string, max: number) {
  if (badOrigin(req)) return err(403, "Forbidden");
  if (rateLimited(req, key, max)) return err(429, "Too many requests");
  return null;
}
export function fail(e: unknown) {
  if (e instanceof ZodError) {
    const errors: Record<string, string> = {};
    for (const i of e.issues) errors[String(i.path[0] ?? "form")] ??= i.message;
    return err(400, "Validation failed", errors);
  }
  console.error("API error:", e instanceof Error ? e.message : "unknown");
  return err(500, "Server error");
}
