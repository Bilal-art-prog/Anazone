import { body, fail, json, parseId, safe, unauthorized } from "@/lib/api";
import { collection, deleteRow, InputError, updateRow, validateRow } from "@/lib/adminStore";

type Ctx = { params: { table: string; id: string } };

export const PATCH = safe(async (req: Request, { params }: Ctx) => {
  const u = unauthorized(); if (u) return u;
  const c = collection(params.table); if (!c) return fail("Unknown collection.", 404);
  const id = parseId(params.id); if (!id) return fail("Invalid id.");
  const b = await body(req); if (!b) return fail("Invalid request.");
  try {
    const v = await validateRow(c, b, true, id);
    return (await updateRow(c, id, v)) ? json({ ok: true }) : fail("Not found.", 404);
  } catch (e) {
    if (e instanceof InputError) return fail(e.message, 422, e.errors);
    throw e;
  }
});

export const DELETE = safe(async (_req: Request, { params }: Ctx) => {
  const u = unauthorized(); if (u) return u;
  const c = collection(params.table); if (!c) return fail("Unknown collection.", 404);
  const id = parseId(params.id); if (!id) return fail("Invalid id.");
  return (await deleteRow(c, id)) ? json({ ok: true }) : fail("Not found.", 404);
});
