import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import TourCard from "@/components/TourCard";
import { getTrips, tripHighlights } from "@/lib/db";
import { greet, waLink } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: "Group Discounts & Winter Tour Offers | Anazone Adventures",
  description: "Explore seasonal northern Pakistan packages, university group discounts & custom private trip options from Rawalpindi with same-day WhatsApp quotes.",
  path: "/offers",
});

export default async function OffersPage() {
  const tripRows = await getTrips();
  const trips = tripRows.slice(0, 6).map((t) => ({
    slug: t.slug,
    name: t.name,
    days: t.days,
    nights: t.nights,
    blurb: t.blurb,
    img: t.img,
    g: t.g,
    next_departure: t.next_departure,
    location: t.location,
    departs: t.departs,
    from_cities: t.from_cities,
    price_pkr: t.price_pkr,
    highlights: tripHighlights(t),
  }));

  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-[1240px] px-6 py-12">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Offers & Group Deals", path: "/offers" }]} />
        <div className="mt-5">
          <div className="dest-eyebrow">Group Quotes &amp; Seasonal Departures</div>
          <h1 className="h-sans mt-2 text-[clamp(34px,5vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]">
            Tour Offers &amp; Group Discounts
          </h1>
          <p className="mt-3 max-w-[660px] text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>
            Instead of artificial coupons, Anazone Adventures gives real group-rate quotes based on your headcount, season, and hotel preferences.
          </p>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {[
            {
              tag: "Educational Groups",
              title: "Schools, Colleges & Universities",
              copy: "Special group discounts for student societies and classes departing from Rawalpindi, Islamabad, Lahore, or Faisalabad.",
              href: "/schools-colleges-universities",
              cta: "Explore Group Trips",
            },
            {
              tag: "Private & Honeymoon",
              title: "Couples & Custom Family Tours",
              copy: "Dedicated private transport and heated separate rooms tailored to your dates, pace, and preferred valleys.",
              href: "/couples-private-trips",
              cta: "Plan Private Trip",
            },
            {
              tag: "Winter & Weekly",
              title: "Direct WhatsApp Quotes",
              copy: "Message us your group size and travel month for the latest seasonal pricing and next open departure date.",
              href: waLink(greet + "Please share current winter offers and group discounts."),
              cta: "Ask on WhatsApp",
              external: true,
            },
          ].map((o) => (
            <div key={o.title} className="flex flex-col rounded-[26px] p-6" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
              <span className="self-start rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#141613]" style={{ background: "var(--lime)" }}>
                {o.tag}
              </span>
              <h2 className="h-sans mt-4 text-xl font-semibold">{o.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{o.copy}</p>
              {o.external ? (
                <a href={o.href} target="_blank" rel="noopener noreferrer" className="btn-3d mt-5 justify-center">
                  <span>{o.cta}</span>
                </a>
              ) : (
                <Link href={o.href} className="mt-5 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>
                  {o.cta}
                </Link>
              )}
            </div>
          ))}
        </div>

        <section className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="h-sans text-3xl font-semibold">Signature Weekly Packages</h2>
            <Link href="/trips" className="text-sm font-semibold underline">View all packages &rarr;</Link>
          </div>
          <div className="tour-grid mt-6">
            {trips.map((t) => (
              <TourCard key={t.slug} t={t} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
