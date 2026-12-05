import { deleteInquiry, setInquiryStatus } from "@/lib/db";
import { body, fail, json, parseId, safe, unauthorized } from "@/lib/api";

const STATUSES = ["new", "contacted", "confirmed", "closed"];
type Ctx = { params: { id: string } };

export const PATCH = safe(async (req: Request, { params }: Ctx) => {
  const u = unauthorized();
  if (u) return u;
  const id = parseId(params.id);
  if (!id) return fail("Invalid id.");
  const b = await body(req);
  if (!b || !STATUSES.includes(b.status as string)) return fail("Invalid status.");
  return (await setInquiryStatus(id, b.status as string)) ? json({ ok: true }) : fail("Not found.", 404);
});

export const DELETE = safe(async (_req: Request, { params }: Ctx) => {
  const u = unauthorized();
  if (u) return u;
  const id = parseId(params.id);
  if (!id) return fail("Invalid id.");
  return (await deleteInquiry(id)) ? json({ ok: true }) : fail("Not found.", 404);
});
