import { addReview, getReviews } from "@/lib/db";
import { validateReview } from "@/lib/validate";
import { body, fail, json, safe } from "@/lib/api";
import { clientIp, isAdmin, rateLimited } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const POST = safe(async (req: Request) => {
  const b = await body(req);
  if (!b) return fail("Invalid request.");
  if (b.website) return json({ ok: true, id: 0 }, 201);
  if (rateLimited("rev:" + clientIp(req), 4)) return fail("Too many reviews from this connection. Please try later.", 429);
  const { value, errors, ok } = validateReview(b);
  if (!ok) return fail("Please fix the highlighted fields.", 422, errors);
  return json({ ok: true, id: await addReview(value) }, 201);
});

// public: approved only; admin: all
export const GET = safe(async () => json({ ok: true, reviews: await getReviews(isAdmin()) }));
