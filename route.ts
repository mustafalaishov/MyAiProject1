import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { createSession } from "@/lib/auth";
import { loginSchema } from "@/lib/validation";
import { err, fail, guard } from "@/lib/http";
const DUMMY = bcrypt.hashSync("timing-equalizer", 12);
export async function POST(req: NextRequest) {
  const g = guard(req, "login", 10); if (g) return g;
  try {
    const d = loginSchema.parse(await req.json());
    const user = await prisma.user.findUnique({ where: { email: d.email } });
    const ok = await bcrypt.compare(d.password, user?.passwordHash ?? DUMMY);
    if (!user || !ok) return err(401, "Invalid email or password");
    await createSession(user.id, user.role);
    return NextResponse.json({ ok: true });
  } catch (e) { return fail(e); }
}
