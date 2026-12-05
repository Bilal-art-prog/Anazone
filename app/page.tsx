import HomeClient from "@/components/HomeClient";
import { getFaqs, getGallery, getPlaces, getReviews, getTrips, getVideos, tripHighlights } from "@/lib/db";
import { getLuxuryHeroData } from "@/lib/luxuryHero";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [tripRows, reviewRows, faqRows, videoRows, places, gallery, hero] = await Promise.all([getTrips(), getReviews(), getFaqs(), getVideos(), getPlaces(), getGallery(), getLuxuryHeroData()]);
  const trips = tripRows.map((t) => ({
    slug: t.slug, name: t.name, days: t.days, nights: t.nights, blurb: t.blurb, img: t.img, g: t.g, next_departure: t.next_departure,
    location: t.location, departs: t.departs, from_cities: t.from_cities, price_pkr: t.price_pkr, highlights: tripHighlights(t),
  }));
  const reviews = reviewRows.map(({ id, name, trip, stars, text }) => ({ id, name, trip, stars, text }));
  const faqs = faqRows.map((f) => [f.q, f.a] as [string, string]);
  const videos = videoRows.map(({ id, kind, src, title, caption, poster }) => ({ id, kind, src, title, caption, poster }));
  return <HomeClient videos={videos} hero={hero} trips={trips} places={places} gallery={gallery} reviews={reviews} faqs={faqs} />;
}
