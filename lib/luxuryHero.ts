import "server-only";
import { heroConfig, type FeaturedTrip, type TrustMetrics } from "@/components/luxury/heroConfig";
import { getReviews, getSettings, getTrips } from "@/lib/db";

// Live data for the luxury hero: featured trip + ratings from approved reviews. Returns null pieces when there is no data.
const avg = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null);

export async function getLuxuryHeroData(): Promise<{ featured: FeaturedTrip | null; trust: TrustMetrics | null }> {
  const [S, trips, reviews] = await Promise.all([getSettings(), getTrips(), getReviews()]); // reviews: approved only
  const t = trips.find((x) => x.slug === S.heroFeaturedSlug) ?? trips[0];

  const featured: FeaturedTrip | null = t
    ? {
        name: t.name,
        days: t.days,
        href: `/trips/${t.slug}`,
        image: heroConfig.images.featured || t.img,
        video: S.heroFeaturedVideo || undefined,
        poster: S.heroFeaturedPoster || heroConfig.images.featured || t.img,
        location: S.heroFeaturedLocation,
        rating: avg(reviews.filter((r) => r.trip === t.name).map((r) => r.stars)),
      }
    : null;

  const all = avg(reviews.map((r) => r.stars));
  const trust: TrustMetrics | null = all == null ? null : { average: all, count: reviews.length, names: reviews.map((r) => r.name) };
  return { featured, trust };
}
