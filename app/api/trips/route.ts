import { getTrips } from "@/lib/db";
import { json, safe } from "@/lib/api";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const GET = safe(async () => json({ ok: true, trips: await getTrips(isAdmin()) }));
