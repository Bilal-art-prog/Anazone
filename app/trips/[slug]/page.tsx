import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import InquiryForm from "@/components/InquiryForm";
import { getTrip, getTrips, tripHighlights } from "@/lib/db";
import { fmtPrice } from "@/lib/packages";
import { dn, bookMessage } from "@/components/TourCard";
import { bg, fmtDate, greet, includes, waLink } from "@/lib/data";
import { tripMedia } from "@/lib/media";
import { FadeImg } from "@/components/DestCard";

export const dynamic = "force-dynamic";

type P = { params: { slug: string } };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const t = await getTrip(params.slug);
  if (!t) return { title: "Trip not found | Anazone Adventures" };
  return {
    title: `${t.name} (${t.days} days) | Anazone Adventures`,
    description: `${t.name} tour from Rawalpindi: ${t.blurb} Get a quote from Anazone Adventures.`,
    openGraph: { images: t.img ? [t.img] : [] },
  };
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

  return (
    <div>
      <SiteHeader />
      <section className="relative flex min-h-[54vh] items-end px-6 pb-10 pt-24 text-white md:min-h-[62vh]" style={{ background: bg(t.g, t.img) }}>
        <div className="mx-auto w-full max-w-[1240px]">
          <Link href="/#trips" className="text-sm opacity-90 hover:underline">&larr; All trips</Link>
          <h1 className="h-sans mt-3 text-[clamp(38px,6vw,84px)] font-semibold leading-[1.02] tracking-[-0.02em]">{t.name}</h1>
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

          {/* departure schedule, pickup cities, duration, price */}
          <dl className="trip-facts mt-8">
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
          <p className="mt-4 text-sm" style={{ color: "var(--muted)" }}>The day-by-day plan, hotel names and pickup times are shared with your booking confirmation.</p>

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

          <h2 className="h-sans mt-10 text-2xl font-semibold">Every trip includes</h2>
          <div className="mt-4 flex flex-wrap gap-2 text-[14px]">
            {includes.map((x) => <span key={x} className="rounded-full px-4 py-2" style={{ border: "1px solid var(--line)", background: "var(--card)" }}>&#10003; {x}</span>)}
          </div>
          <p className="mt-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            Price depends on group size, hotel level and season. Every quote is made for your group with no hidden extras.
          </p>
          <a href={waLink(`${greet}I am interested in the ${t.name} trip (${t.days} days). Please share the quote and next departure date. Group size: __.`)}
            className="mt-5 inline-block rounded-full px-6 py-3.5 text-sm font-semibold text-[#141613]" style={{ background: "var(--lime)", border: "1px solid var(--lime)" }}>Ask on WhatsApp</a>
        </div>

        <aside className="flex-1 lg:sticky lg:top-24 lg:self-start">
          <div className="lift rounded-[26px] p-6" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
            <div className="trip-price">
              <small>{price ? "Starting from" : "Pricing"}</small>
              <div><b className="h-sans">{price ?? "Price on request"}</b>{price && <span> / person</span>}</div>
              <span className="trip-price-meta">{dn(t)} &middot; {t.departs || "Dates on request"}</span>
              <a href={waLink(bookMessage(card))} target="_blank" rel="noopener noreferrer" className="btn-3d mt-4 w-full justify-center">
                <span>Book on WhatsApp</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
              </a>
            </div>
            <h2 className="h-sans mt-6 text-xl font-semibold">Or request a quote</h2>
            <p className="mb-4 mt-1.5 text-sm" style={{ color: "var(--muted)" }}>Private group, different dates or a question? We reply the same day. No payment needed now.</p>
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
                  <span className="absolute left-4 top-3.5 rounded-full bg-black/35 px-3.5 py-1.5 text-[13px] font-semibold text-white">{dn(o)}</span>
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
