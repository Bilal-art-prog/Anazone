import { body, fail, json, safe, unauthorized } from "@/lib/api";
import { collection, reorder } from "@/lib/adminStore";

type Ctx = { params: { table: string } };

// body: { ids: [3, 1, 2, ...] } in the new display order
export const POST = safe(async (req: Request, { params }: Ctx) => {
  const u = unauthorized(); if (u) return u;
  const c = collection(params.table); if (!c || !c.sortable) return fail("This list cannot be reordered.", 404);
  const b = await body(req);
  const ids = Array.isArray(b?.ids) ? b!.ids.map(Number) : [];
  if (!ids.length || ids.some((n) => !Number.isInteger(n) || n < 1)) return fail("ids must be a list of row ids.");
  await reorder(c, ids);
  return json({ ok: true });
});
