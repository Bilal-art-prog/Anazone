import { revalidatePath } from "next/cache";
import { body, fail, json, safe, unauthorized } from "@/lib/api";
import { collection, insertRow, InputError, listRows, validateRow } from "@/lib/adminStore";

export const dynamic = "force-dynamic";
type Ctx = { params: { table: string } };

export const GET = safe(async (_req: Request, { params }: Ctx) => {
  const u = unauthorized(); if (u) return u;
  const c = collection(params.table); if (!c) return fail("Unknown collection.", 404);
  return json({ ok: true, rows: await listRows(c) });
});

export const POST = safe(async (req: Request, { params }: Ctx) => {
  const u = unauthorized(); if (u) return u;
  const c = collection(params.table); if (!c) return fail("Unknown collection.", 404);
  const b = await body(req); if (!b) return fail("Invalid request.");
  try {
    const v = await validateRow(c, { ...c.defaults, ...b }, false);
    const id = await insertRow(c, v);
    revalidatePath("/", "layout");
    return json({ ok: true, id }, 201);
  } catch (e) {
    if (e instanceof InputError) return fail(e.message, 422, e.errors);
    throw e;
  }
});
