import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import TourCard from "@/components/TourCard";
import InquiryForm from "@/components/InquiryForm";
import { getTrips, tripHighlights } from "@/lib/db";
import { greet, includes, waLink } from "@/lib/data";
import { faqPageSchema, getDestDifficulty, getDestinationQuestions } from "@/lib/aeo";
import { absUrl, DESTINATIONS, destinationBySlug, pageMetadata } from "@/lib/seo";

export const revalidate = 60;

type P = { params: { slug: string } };

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: P): Metadata {
  const dest = destinationBySlug(params.slug);
  if (!dest) return { title: "Destination Not Found | Anazone Adventures" };
  return pageMetadata({
    title: dest.title,
    description: dest.description,
    path: `/destinations/${dest.slug}`,
    image: dest.heroImg,
    keywords: [dest.name, `${dest.name} tour`, `${dest.name} package from Rawalpindi`],
  });
}

export default async function DestinationPage({ params }: P) {
  const dest = destinationBySlug(params.slug);
  if (!dest) notFound();

  const tripRows = await getTrips();
  const matching = tripRows
    .filter((t) => dest.matchTerms.some((term) => `${t.name} ${t.location} ${t.slug}`.toLowerCase().includes(term)))
    .map((t) => ({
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

  const specs = getDestDifficulty(dest.slug);
  const qas = getDestinationQuestions(dest);
  const faqLd = faqPageSchema(qas);

  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: dest.name,
    description: dest.description,
    url: absUrl(`/destinations/${dest.slug}`),
    image: absUrl(dest.heroImg),
    touristType: ["Group travellers", "Families", "Couples", "University & school groups"],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />
      <SiteHeader />
      <section className="relative flex min-h-[50vh] items-end overflow-hidden px-6 pb-10 pt-24 text-white md:min-h-[56vh]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={dest.heroImg}
          alt={dest.heroAlt}
          width={1024}
          height={764}
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,14,11,.88), rgba(10,14,11,.25) 60%, rgba(10,14,11,.35))" }} />
        <div className="relative z-10 mx-auto w-full max-w-[1240px]">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Destinations", path: "/destinations" }, { name: dest.name, path: `/destinations/${dest.slug}` }]} dark />
          <div className="mt-4 inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
            {dest.region}
          </div>
          <h1 className="h-sans mt-3 text-[clamp(36px,5.6vw,74px)] font-semibold leading-[1.03] tracking-[-0.02em]">
            {dest.name} Tours &amp; Packages
          </h1>
          <p className="mt-3 max-w-[640px] text-[17px] text-white/90">{dest.overview}</p>
        </div>
      </section>

      <main className="mx-auto max-w-[1240px] px-6 py-14">
        <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr]">
          <div>
            {/* Quick Facts box */}
            <div className="mb-8 rounded-2xl p-5" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
              <h2 className="h-sans text-lg font-semibold">Quick facts: {dest.name}</h2>
              <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                <div><dt className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Region</dt><dd className="mt-0.5 font-semibold">{dest.region}</dd></div>
                <div><dt className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Recommended Length</dt><dd className="mt-0.5 font-semibold">{specs.duration}</dd></div>
                <div><dt className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Difficulty</dt><dd className="mt-0.5 font-semibold">{specs.difficulty}</dd></div>
                <div><dt className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Ideal For</dt><dd className="mt-0.5 font-semibold">{specs.idealFor}</dd></div>
              </dl>
            </div>

            <h2 className="h-sans text-2xl font-semibold">Top Places to Visit in {dest.name}</h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {dest.highlights.map((h) => (
                <li key={h} className="rounded-2xl px-4 py-3 text-[15px] font-medium" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                  &#10003; {h}
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl p-5" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                <h3 className="h-sans text-base font-semibold">Best Time to Visit</h3>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{dest.bestSeason}</p>
              </div>
              <div className="rounded-2xl p-5" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                <h3 className="h-sans text-base font-semibold">Departures &amp; Route</h3>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{dest.travelFrom}</p>
              </div>
            </div>

            <h2 className="h-sans mt-10 text-2xl font-semibold">Every Trip Includes</h2>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              {includes.map((inc) => (
                <span key={inc} className="rounded-full px-4 py-2" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                  &#10003; {inc}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={waLink(`${greet}I would like a quote for a ${dest.name} trip. Group size: __. Preferred dates: __.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d"
              >
                <span>Get a quote on WhatsApp</span>
              </a>
              <Link href="/trips" className="rounded-full px-5 py-3 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>
                View all tour packages
              </Link>
            </div>

            {/* Question-first Answers section for AEO */}
            <section className="mt-12" aria-labelledby="dest-answers-heading">
              <div className="flex items-center justify-between gap-4">
                <h2 id="dest-answers-heading" className="h-sans text-2xl font-semibold">Answers: Visiting {dest.name}</h2>
                <Link href="/faq" className="text-sm font-semibold underline">All 23 FAQs &rarr;</Link>
              </div>
              <div className="mt-4 grid gap-3">
                {qas.map((qa) => (
                  <article key={qa.q} className="rounded-2xl p-5" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                    <h3 className="h-sans text-base font-semibold">{qa.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{qa.a}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="rounded-[26px] p-6 lg:sticky lg:top-24 lg:self-start" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
            <h2 className="h-sans text-xl font-semibold">Request a {dest.name} Quote</h2>
            <p className="mb-4 mt-1.5 text-sm" style={{ color: "var(--muted)" }}>
              Public group departure or private custom trip? Share your group size and dates for a same-day response.
            </p>
            <InquiryForm tripNames={tripRows.map((x) => x.name)} defaultTrip={matching[0]?.name} submitLabel="Request quote" />
          </aside>
        </div>

        {matching.length > 0 && (
          <section className="mt-16">
            <h2 className="h-sans text-3xl font-semibold">Packages Visiting {dest.name}</h2>
            <div className="tour-grid mt-6">
              {matching.map((t) => (
                <TourCard key={t.slug} t={t} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
