import type { MetadataRoute } from "next";
import { getTrips } from "@/lib/db";
import { BLOG_POSTS, DESTINATIONS, LAST_UPDATED, SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const trips = await getTrips();
  const staticPages = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/trips", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/destinations", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/schools-colleges-universities", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/couples-private-trips", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/offers", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/blog", priority: 0.75, changeFrequency: "weekly" as const },
    { path: "/faq", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/policies", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.75, changeFrequency: "monthly" as const },
  ];
  return [
    ...staticPages.map((p) => ({
      url: `${SITE_URL}${p.path === "/" ? "" : p.path}`,
      lastModified: LAST_UPDATED,
      priority: p.priority,
      changeFrequency: p.changeFrequency,
    })),
    ...trips.map((t) => ({
      url: `${SITE_URL}/trips/${t.slug}`,
      lastModified: LAST_UPDATED,
      priority: 0.85,
      changeFrequency: "weekly" as const,
    })),
    ...DESTINATIONS.map((d) => ({
      url: `${SITE_URL}/destinations/${d.slug}`,
      lastModified: LAST_UPDATED,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...BLOG_POSTS.map((b) => ({
      url: `${SITE_URL}/blog/${b.slug}`,
      lastModified: b.date,
      priority: 0.75,
      changeFrequency: "monthly" as const,
    })),
  ];
}
