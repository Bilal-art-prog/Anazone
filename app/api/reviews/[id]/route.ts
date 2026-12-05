import { deleteReview, setReviewApproved } from "@/lib/db";
import { body, fail, json, parseId, safe, unauthorized } from "@/lib/api";
import { revalidatePath } from "next/cache";

type Ctx = { params: { id: string } };

export const PATCH = safe(async (req: Request, { params }: Ctx) => {
  const u = unauthorized();
  if (u) return u;
  const id = parseId(params.id);
  if (!id) return fail("Invalid id.");
  const b = await body(req);
  if (!b || typeof b.approved !== "boolean") return fail("approved must be true or false.");
  if (!(await setReviewApproved(id, b.approved))) return fail("Not found.", 404);
  revalidatePath("/");
  return json({ ok: true });
});

export const DELETE = safe(async (_req: Request, { params }: Ctx) => {
  const u = unauthorized();
  if (u) return u;
  const id = parseId(params.id);
  if (!id) return fail("Invalid id.");
  if (!(await deleteReview(id))) return fail("Not found.", 404);
  revalidatePath("/");
  return json({ ok: true });
});
