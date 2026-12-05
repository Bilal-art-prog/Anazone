import { db } from "@/lib/db";
import { json } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const d = await db();
    const n = async (t: string) => (await d.unsafe(`SELECT COUNT(*)::int c FROM ${t}`))[0].c as number;
    return json({ ok: true, database: "connected (postgres)", counts: { trips: await n("trips"), inquiries: await n("inquiries"), reviews: await n("reviews") } });
  } catch (e) {
    console.error("[health]", e);
    return json({ ok: false, database: "error" }, 500);
  }
}
