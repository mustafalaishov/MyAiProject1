import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
const COOKIE = "session";
const MAX_AGE = 60 * 60 * 24 * 7;
export type Session = { userId: string; role: "USER" | "ADMIN" };
function key() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error("AUTH_SECRET must be set (32+ chars)");
  return new TextEncoder().encode(s);
}
export async function createSession(userId: string, role: "USER" | "ADMIN") {
  const token = await new SignJWT({ role }).setProtectedHeader({ alg: "HS256" })
    .setSubject(userId).setIssuedAt().setExpirationTime(`${MAX_AGE}s`).sign(key());
  cookies().set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: MAX_AGE });
}
export async function getSession(): Promise<Session | null> {
  try {
    const t = cookies().get(COOKIE)?.value;
    if (!t) return null;
    const { payload } = await jwtVerify(t, key(), { algorithms: ["HS256"] });
    if (!payload.sub) return null;
    return { userId: payload.sub, role: payload.role === "ADMIN" ? "ADMIN" : "USER" };
  } catch { return null; }
}
export function destroySession() { cookies().delete(COOKIE); }
