import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import TourCard from "@/components/TourCard";
import { getTrips, tripHighlights } from "@/lib/db";
import { greet, waLink } from "@/lib/data";
import { DESTINATIONS, pageMetadata } from "@/lib/seo";
import { getTripQuickSpecs } from "@/lib/aeo";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: "Northern Pakistan Tour Packages 2026 | Anazone Adventures",
  description: "Browse signature northern Pakistan group tour packages from Rawalpindi & Islamabad: Hunza, Skardu, Neelum Valley, Swat, Kalam, Kumrat & Fairy Meadows.",
  path: "/trips",
  keywords: ["Skardu tour packages", "Hunza tour from Islamabad Rawalpindi", "Neelum Valley tour", "Kumrat Valley tour"],
});

export default async function TripsPage() {
  const tripRows = await getTrips();
  const trips = tripRows.map((t) => ({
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
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Tour Packages", path: "/trips" }]} />
        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="dest-eyebrow">Departing from Rawalpindi, Islamabad &amp; Lahore</div>
            <h1 className="h-sans mt-2 text-[clamp(34px,5vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]">
              Northern Pakistan Tour Packages
            </h1>
            <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>
              Weekly group departures and customizable private itineraries across Hunza, Skardu, Neelum Valley, Swat, Kalam, Kumrat, and Fairy Meadows.
            </p>
          </div>
          <a
            href={waLink(greet + "I would like a quote for a northern Pakistan tour package.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d"
          >
            <span>Get a quote on WhatsApp</span>
          </a>
        </div>

        <div className="tour-grid mt-10">
          {trips.map((t) => (
            <TourCard key={t.slug} t={t} />
          ))}
        </div>

        <section className="mt-14 rounded-[28px] p-6 md:p-8" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
          <h2 className="h-sans text-2xl font-semibold">Tour Comparison: Duration, Season &amp; Difficulty</h2>
          <p className="mt-1.5 text-sm" style={{ color: "var(--muted)" }}>
            Compare northern Pakistan packages by trip length, road difficulty, and ideal group style.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr style={{ borderBottom: "2px solid var(--line)", color: "var(--muted)" }}>
                  <th className="py-2.5 pr-4 font-bold uppercase tracking-wider text-xs">Package</th>
                  <th className="py-2.5 pr-4 font-bold uppercase tracking-wider text-xs">Duration</th>
                  <th className="py-2.5 pr-4 font-bold uppercase tracking-wider text-xs">Difficulty</th>
                  <th className="py-2.5 pr-4 font-bold uppercase tracking-wider text-xs">Ideal For</th>
                  <th className="py-2.5 font-bold uppercase tracking-wider text-xs">Pickup</th>
                </tr>
              </thead>
              <tbody>
                {trips.map((t) => {
                  const sp = getTripQuickSpecs(t);
                  return (
                    <tr key={t.slug} style={{ borderBottom: "1px solid var(--line)" }}>
                      <td className="py-3 pr-4 font-semibold"><Link href={`/trips/${t.slug}`} className="underline">{t.name}</Link></td>
                      <td className="py-3 pr-4 whitespace-nowrap">{sp.duration}</td>
                      <td className="py-3 pr-4" style={{ color: "var(--muted)" }}>{sp.difficulty}</td>
                      <td className="py-3 pr-4" style={{ color: "var(--muted)" }}>{sp.idealFor}</td>
                      <td className="py-3" style={{ color: "var(--muted)" }}>{sp.departure}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-16 rounded-[28px] p-8" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
          <h2 className="h-sans text-2xl font-semibold">Planning a custom, university or couples trip?</h2>
          <p className="mt-2 max-w-[640px] text-[15.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
            Every signature route can also be arranged as a private family/couples journey or an institutional group tour with dedicated transport and rooms.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/schools-colleges-universities" className="rounded-full px-5 py-3 text-sm font-semibold text-[#141613]" style={{ background: "var(--lime)" }}>
              Schools &amp; University Group Trips
            </Link>
            <Link href="/couples-private-trips" className="rounded-full px-5 py-3 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>
              Couples &amp; Private Trips
            </Link>
            <Link href="/destinations" className="rounded-full px-5 py-3 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>
              Explore Destinations ({DESTINATIONS.length})
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
