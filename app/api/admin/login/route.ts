import { NextResponse } from "next/server";
import { checkPassword, clientIp, COOKIE, createSession, rateLimited } from "@/lib/auth";
import { body, fail, safe } from "@/lib/api";

export const POST = safe(async (req: Request) => {
  if (rateLimited("login:" + clientIp(req), 5, 15 * 60 * 1000)) return fail("Too many attempts. Try again in 15 minutes.", 429);
  const b = await body(req);
  if (!b || typeof b.password !== "string" || !checkPassword(b.password)) return fail("Wrong password.", 401);
  const s = createSession();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, s.value, {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production" && process.env.INSECURE_COOKIE !== "1", path: "/", maxAge: s.maxAge,
  });
  return res;
});
