import "server-only";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";

export const json = (data: unknown, status = 200) => NextResponse.json(data, { status });
export const fail = (error: string, status = 400, errors?: Record<string, string>) => json({ ok: false, error, errors }, status);

export async function body(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const b = await req.json();
    return b && typeof b === "object" && !Array.isArray(b) ? b : null;
  } catch {
    return null;
  }
}
export const unauthorized = () => (isAdmin() ? null : fail("Not signed in.", 401));
export const parseId = (s: string) => (/^\d+$/.test(s) ? Number(s) : null);

// wraps a handler so unexpected errors return JSON 500 instead of crashing
export function safe<A extends unknown[]>(fn: (...a: A) => Promise<Response> | Response) {
  return async (...a: A) => {
    try {
      return await fn(...a);
    } catch (e) {
      console.error("[api]", e);
      return fail("Server error. Please try again or contact us on WhatsApp.", 500);
    }
  };
}
