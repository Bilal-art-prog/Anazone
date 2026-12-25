import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import InquiryForm from "@/components/InquiryForm";
import { getTrip, getTrips, tripHighlights } from "@/lib/db";
import { fmtPrice } from "@/lib/packages";
import { dn, bookMessage } from "@/components/TourCard";
import { bg, fmtDate, greet, includes, waLink } from "@/lib/data";
import { tripMedia } from "@/lib/media";
import { FadeImg } from "@/components/DestCard";
import { faqPageSchema, getTripQuestions, getTripQuickSpecs } from "@/lib/aeo";
import { absUrl, BRAND_NAME, buildItineraryOutline, pageMetadata } from "@/lib/seo";

export const revalidate = 60;

type P = { params: { slug: string } };

function clampTitle(name: string) {
  const candidates = [
    `${name} | Anazone Adventures`,
    `${name} | Anazone`,
    `${name} Package | Anazone Adventures`,
    `${name} from Rawalpindi | Anazone`,
  ];
  const sweet = candidates.find((c) => c.length >= 50 && c.length <= 60);
  if (sweet) return sweet;
  if (name.length >= 50 && name.length <= 60) return name;
  const suffix = " | Anazone";
  const maxBase = 60 - suffix.length;
  const words = name.split(/\s+/);
  let cut = "";
  for (const w of words) {
    if ((cut + (cut ? " " : "") + w).length <= maxBase) cut += (cut ? " " : "") + w;
    else break;
  }
  const out = `${cut || name.slice(0, maxBase).trim()}${suffix}`;
  return out.length < 50 ? `${out} Tours`.slice(0, 60) : out;
}

function clampDesc(name: string, days: number, blurb: string) {
  let base = `${days}-day ${name} from Rawalpindi: ${blurb} Book group or private trips on WhatsApp with Anazone Adventures.`;
  if (base.length < 140) base += " Includes transport, hotels & guide.";
  if (base.length <= 160) return base;
  const words = base.slice(0, 160).split(/\s+/);
  words.pop();
  const trimmed = words.join(" ").replace(/[,:;.\-]+$/, "");
  return trimmed.length >= 140 ? `${trimmed}.` : base.slice(0, 157).trim() + "...";
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const t = await getTrip(params.slug);
  if (!t) return { title: "Trip Not Found | Anazone Adventures" };
  return pageMetadata({
    title: clampTitle(t.name),
    description: clampDesc(t.name, t.days, t.blurb),
    path: `/trips/${t.slug}`,
    image: t.img || undefined,
    keywords: [t.name, t.location, `${t.location} tour package from Rawalpindi`].filter(Boolean),
  });
}

export default async function TripPage({ params }: P) {
  const t = await getTrip(params.slug);
  if (!t) notFound();
  const all = await getTrips();
  const others = all.filter((x) => x.id !== t.id).slice(0, 3);
  const highlights = tripHighlights(t);
  const price = fmtPrice(t.price_pkr);
  const from = t.from_cities || "Rawalpindi / Islamabad";
  const card = { ...t, highlights };
  const date = fmtDate(t.next_departure);
  const media = tripMedia[t.slug] ?? [];
  const itinerary = buildItineraryOutline(t.days, highlights, t.blurb);
  const specs = getTripQuickSpecs(t);
  const qas = getTripQuestions(t);
  const faqLd = faqPageSchema(qas);

  const tripSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: t.name,
    description: t.blurb,
    url: absUrl(`/trips/${t.slug}`),
    image: t.img ? absUrl(t.img) : undefined,
    touristType: ["Group tours", "Families", "Couples", "University & school groups"],
    provider: { "@type": "TravelAgency", name: BRAND_NAME, url: absUrl("/") },
    ...(price && t.price_pkr
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "PKR",
            price: t.price_pkr,
            availability: "https://schema.org/InStock",
            url: absUrl(`/trips/${t.slug}`),
          },
        }
      : {}),
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tripSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />
      <SiteHeader />
      <section className="relative flex min-h-[54vh] items-end px-6 pb-10 pt-24 text-white md:min-h-[62vh]" style={{ background: bg(t.g, t.img) }}>
        <div className="mx-auto w-full max-w-[1240px]">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Trips", path: "/trips" }, { name: t.name, path: `/trips/${t.slug}` }]} dark />
          <h1 className="h-sans mt-3 text-[clamp(36px,5.6vw,78px)] font-semibold leading-[1.02] tracking-[-0.02em]">{t.name}</h1>
          <div className="mt-4 flex flex-wrap gap-2.5 text-sm font-semibold">
            {t.location && <span className="trip-pill">{t.location}</span>}
            <span className="trip-pill">{dn(t)}</span>
            <span className="trip-pill">{t.departs || (date ? `Next trip: ${date}` : "Dates on request")}</span>
            <span className="trip-pill">From {from}</span>
          </div>
        </div>
      </section>

      <main className="mx-auto flex max-w-[1240px] flex-col gap-10 px-6 py-14 lg:flex-row">
        <div className="min-w-0 flex-[1.5]">
          <h2 className="h-sans text-2xl font-semibold">About this trip</h2>
          <p className="mt-3 text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>{t.blurb}</p>
          {t.description && (
            <div className="mt-5 grid gap-4 text-[16px] leading-relaxed">
              {t.description.split(/\n{2,}/).map((para, i) => <p key={i} className="whitespace-pre-line">{para}</p>)}
            </div>
          )}

          {/* Quick Facts box */}
          <div className="mt-8 rounded-2xl p-5" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
            <h2 className="h-sans text-lg font-semibold">Quick facts</h2>
            <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Duration</dt><dd className="mt-0.5 font-semibold">{specs.duration}</dd></div>
              <div><dt className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Difficulty</dt><dd className="mt-0.5 font-semibold">{specs.difficulty}</dd></div>
              <div><dt className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Ideal For</dt><dd className="mt-0.5 font-semibold">{specs.idealFor}</dd></div>
              <div><dt className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Pickup Cities</dt><dd className="mt-0.5 font-semibold">{specs.departure}</dd></div>
              <div className="sm:col-span-2"><dt className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Best Season</dt><dd className="mt-0.5 font-medium" style={{ color: "var(--muted)" }}>{specs.bestSeason}</dd></div>
            </dl>
          </div>

          {/* departure schedule, pickup cities, duration, price */}
          <dl className="trip-facts mt-6">
            <div><dt>Duration</dt><dd>{dn(t)}</dd></div>
            <div><dt>Departs</dt><dd>{t.departs || "On request"}</dd></div>
            <div><dt>Pickup cities</dt><dd>{from}</dd></div>
            <div><dt>Next departure</dt><dd>{date ?? "Ask for the next date"}</dd></div>
            <div><dt>Price</dt><dd>{price ? <>{price} <small>/ person</small></> : "Price on request"}</dd></div>
          </dl>

          <h2 className="h-sans mt-10 text-2xl font-semibold">Route &amp; highlights</h2>
          <ol className="trip-route mt-5">
            {highlights.map((h, i) => (
              <li key={h}><span className="trip-step h-sans">{String(i + 1).padStart(2, "0")}</span><span>{h}</span></li>
            ))}
          </ol>

          <h2 className="h-sans mt-10 text-2xl font-semibold">Itinerary outline</h2>
          <div className="mt-4 grid gap-3">
            {itinerary.map((step) => (
              <div key={step.day} className="rounded-2xl p-4" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted)" }}>{step.day}</div>
                <h3 className="h-sans mt-1 text-base font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{step.summary}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm" style={{ color: "var(--muted)" }}>The exact day-by-day schedule, hotel names and pickup times are shared with your booking confirmation.</p>

          {media.length > 0 && (
            <>
              <h2 className="h-sans mt-10 text-2xl font-semibold">Trip gallery</h2>
              <div className="trip-gallery mt-4">
                {media.map((m) => (
                  <a key={m.src} href={m.src} target="_blank" rel="noopener noreferrer" className="exp-card" aria-label={`Open full size: ${m.alt}`}>
                    <FadeImg src={m.src} alt={m.alt} className="exp-img" />
                    {m.label && <span className="exp-label">{m.label}</span>}
                  </a>
                ))}
              </div>
            </>
          )}

          <h2 className="h-sans mt-10 text-2xl font-semibold">What&apos;s included in every trip</h2>
          <div className="mt-4 flex flex-wrap gap-2 text-[14px]">
            {includes.map((x) => <span key={x} className="rounded-full px-4 py-2" style={{ border: "1px solid var(--line)", background: "var(--card)" }}>&#10003; {x}</span>)}
          </div>
          <p className="mt-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            Final quotes adjust for group size, hotel category and season. Every quote is shared clearly on WhatsApp with no hidden extras.
          </p>
          <a href={waLink(`${greet}I am interested in the ${t.name} trip (${t.days} days). Please share the quote and next departure date. Group size: __.`)}
            target="_blank" rel="noopener noreferrer"
            className="mt-5 inline-block rounded-full px-6 py-3.5 text-sm font-semibold text-[#141613]" style={{ background: "var(--lime)", border: "1px solid var(--lime)" }}>Get a quote on WhatsApp</a>

          {/* Question-first Answers section for AEO */}
          <section className="mt-12" aria-labelledby="trip-answers-heading">
            <div className="flex items-center justify-between gap-4">
              <h2 id="trip-answers-heading" className="h-sans text-2xl font-semibold">Answers: {t.name}</h2>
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

        <aside className="flex-1 lg:sticky lg:top-24 lg:self-start">
          <div className="lift rounded-[26px] p-6" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
            <div className="trip-price">
              <small>{price ? "Starting from" : "Pricing"}</small>
              <div><b className="h-sans">{price ?? "Price on request"}</b>{price && <span> / person</span>}</div>
              <span className="trip-price-meta">{dn(t)} &middot; {t.departs || "Dates on request"}</span>
              <a href={waLink(bookMessage(card))} target="_blank" rel="noopener noreferrer" className="btn-3d mt-4 w-full justify-center">
                <span>Get a quote on WhatsApp</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
              </a>
            </div>
            <h2 className="h-sans mt-6 text-xl font-semibold">Or request a custom quote</h2>
            <p className="mb-4 mt-1.5 text-sm" style={{ color: "var(--muted)" }}>Private group, university batch, or different dates? We reply the same day.</p>
            <InquiryForm tripNames={all.map((x) => x.name)} defaultTrip={t.name} submitLabel="Request quote" />
          </div>
        </aside>
      </main>

      {others.length > 0 && (
        <section className="mx-auto max-w-[1240px] px-6">
          <h2 className="h-sans text-3xl font-semibold">More signature trips</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <Link key={o.id} href={`/trips/${o.slug}`} className="tilt block overflow-hidden rounded-[26px]" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                <div className="relative h-[170px]" style={{ background: bg(o.g, o.img) }}>
                  <span className="absolute left-4 top-3.5 rounded-full bg-black/55 px-3.5 py-1.5 text-[13px] font-semibold text-white">{dn(o)}</span>
                </div>
                <div className="p-5"><div className="h-sans text-lg font-semibold">{o.name}</div><p className="mt-1 line-clamp-2 text-sm" style={{ color: "var(--muted)" }}>{o.blurb}</p><div className="mt-3 text-sm font-semibold">{fmtPrice(o.price_pkr) ? `${fmtPrice(o.price_pkr)} / person` : "Price on request"}</div></div>
              </Link>
            ))}
          </div>
        </section>
      )}
      <Footer />
    </div>
  );
}
