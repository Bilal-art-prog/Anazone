import type { MetadataRoute } from "next";
import { getTrips } from "@/lib/db";

export const dynamic = "force-dynamic";
const base = process.env.NEXT_PUBLIC_SITE_URL || "https://anazoneadventures.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [{ url: base, priority: 1 }, ...(await getTrips()).map((t) => ({ url: `${base}/trips/${t.slug}`, priority: 0.8 }))];
}
