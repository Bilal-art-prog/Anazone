import { revalidatePath } from "next/cache";
import { body, fail, json, safe, unauthorized } from "@/lib/api";
import { getSettings, saveSettings } from "@/lib/db";
import { InputError, validateSettings } from "@/lib/adminStore";

export const dynamic = "force-dynamic";

export const GET = safe(async () => unauthorized() ?? json({ ok: true, settings: await getSettings() }));

export const PUT = safe(async (req: Request) => {
  const u = unauthorized(); if (u) return u;
  const b = await body(req); if (!b) return fail("Invalid request.");
  try {
    await saveSettings(validateSettings(b));
    revalidatePath("/", "layout");
    return json({ ok: true, settings: await getSettings() });
  } catch (e) {
    if (e instanceof InputError) return fail(e.message, 422, e.errors);
    throw e;
  }
});
