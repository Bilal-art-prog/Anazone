"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import LuxuryHero from "@/components/luxury/LuxuryHero";
import type { FeaturedTrip, TrustMetrics } from "@/components/luxury/heroConfig";
import Footer from "@/components/Footer";
import { initFx } from "@/lib/fx";
import { steps, waLink, greet, placeRegion, matchTrip } from "@/lib/data";
import { destinationSlugForPlace } from "@/lib/seo";
import { site, telHref } from "@/lib/site";
import DestCard, { FadeImg } from "@/components/DestCard";
import TourCard, { type TourCardData } from "@/components/TourCard";
import { experiencePhotos } from "@/lib/media";
import type { PublicReview } from "@/components/Feedback";
import type { PlayerVideo } from "@/components/GuestVideoPlayer";

const CustomTrips = dynamic(() => import("@/components/CustomTrips"), { ssr: true });
const Feedback = dynamic(() => import("@/components/Feedback"), { ssr: true });
const YouTubeLite = dynamic(() => import("@/components/YouTubeLite"), { ssr: true });
const Faq = dynamic(() => import("@/components/Faq"), { ssr: true });
const InquiryForm = dynamic(() => import("@/components/InquiryForm"), { ssr: true });
const WhatsAppWidget = dynamic(() => import("@/components/WhatsAppWidget"), { ssr: false });

export type HomeTrip = TourCardData;
export type HomePlace = { name: string; sub: string; img: string; g: string };
export type HomeGallery = { img: string; cap: string; area: string; tall: number };
type Props = { videos: PlayerVideo[]; hero: { featured: FeaturedTrip | null; trust: TrustMetrics | null }; trips: HomeTrip[]; places: HomePlace[]; gallery: HomeGallery[]; reviews: PublicReview[]; faqs: [string, string][] };

export default function HomeClient({ videos, hero, trips, places, gallery, reviews, faqs }: Props) {
  const tripNames = trips.map((t) => t.name);
  const S = site(); // admin-edited contact + images
  const WA = waLink(greet + "I found your website and want to plan a trip.");
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const destBar = useRef<HTMLDivElement>(null);
  const destCount = useRef<HTMLElement>(null);
  const dests = places.map((p) => {
    const t = matchTrip(p.name, trips);
    const destSlug = destinationSlugForPlace(p.name);
    return { ...p, region: placeRegion(p.name), days: t?.days, href: `/destinations/${destSlug}`, cta: "Explore destination" };
  });
  const pad2 = (n: number) => String(n).padStart(2, "0");
  // distance between two cards = one "step" of the carousel
  const destStep = () => {
    const c = track.current?.children;
    return c && c.length > 1 ? Math.max(1, (c[1] as HTMLElement).offsetLeft - (c[0] as HTMLElement).offsetLeft) : 340;
  };
  // prev/next: smoothly scroll the horizontal track by one card (never hijacks vertical page scroll)
  const goDest = (dir: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * destStep(), behavior: "smooth" });
  };
  const SHOW = 6;
  const [allTours, setAllTours] = useState(false);
  const [showWa, setShowWa] = useState(false);

  // lightweight WhatsApp button visibility toggle (only updates state when threshold is crossed)
  useEffect(() => {
    let threshold = window.innerHeight * 1.2;
    let visible = window.scrollY > threshold;
    setShowWa(visible);
    let raf = 0;
    const check = () => {
      raf = 0;
      const next = window.scrollY > threshold;
      if (next !== visible) {
        visible = next;
        setShowWa(next);
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    const onResize = () => { threshold = window.innerHeight * 1.2; onScroll(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // sync destinations progress bar and counter with manual horizontal scroll/swipe
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const sync = () => {
      raf = 0;
      const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
      const progress = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
      destBar.current?.style.setProperty("--dp", progress.toFixed(4));
      const step = destStep();
      const idx = Math.min(dests.length - 1, Math.max(0, Math.round(el.scrollLeft / step)));
      if (destCount.current) destCount.current.textContent = pad2(idx + 1);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(sync); };
    sync();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [dests.length]);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    return initFx();
  }, []);

  // scroll reveal: [data-reveal] blocks fade in and settle upward as they enter the viewport (GPU-composited, zero scroll listeners)
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window) || !els.length) return;
    document.documentElement.classList.add("reveal-ready");
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const words = ["Choose a trip", "Message us", "Get your quote", "Confirm", "Meet the group", "Hit the road", "Sunrise viewing", "Mountains"];

  return (
    <div ref={root}>
      <LuxuryHero featured={hero.featured} trust={hero.trust} />

      <main>
      {/* destinations: manual horizontal scroll/swipe + arrow buttons (no vertical scroll-jacking) */}
      <section id="places" data-reveal className="relative pt-24 md:pt-32">
        <div className="dest-head flex flex-wrap items-end justify-between gap-x-8 gap-y-5 px-7 md:px-14">
          <div>
            <div className="dest-eyebrow">Destinations &middot; Northern Pakistan</div>
            <h2 className="h-sans mt-3 text-[clamp(34px,5vw,68px)] font-semibold leading-[1.05] tracking-[-0.02em]">Where will you wake up?</h2>
            <Link href="/destinations" className="mt-2 inline-block text-sm font-semibold underline">View all destination guides &rarr;</Link>
          </div>
          {/* carousel controls live in the header so the floating chat button can never cover them */}
          <div className="dest-ctrl">
            <span className="dest-count h-sans"><b ref={destCount}>01</b><span> / {pad2(dests.length)}</span></span>
            <div ref={destBar} className="dest-bar" aria-hidden="true"><span /></div>
            <div className="flex gap-2.5">
              <button type="button" className="dest-nav" onClick={() => goDest(-1)} aria-label="Previous destination">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
              </button>
              <button type="button" className="dest-nav dest-nav-next" onClick={() => goDest(1)} aria-label="Next destination">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </button>
            </div>
          </div>
        </div>
        <div ref={track} className="dest-track mt-9 flex gap-6 overflow-x-auto px-7 py-3 md:px-14" aria-label="Northern Pakistan destinations">
          {dests.map((d) => (
            <div key={d.name} className="dest-in h-[min(52vh,520px)] min-h-[320px] w-[min(80vw,420px)] shrink-0 snap-start">
              <DestCard name={d.name} sub={d.sub} img={d.img} g={d.g} region={d.region} days={d.days} href={d.href} cta={d.cta} eager={false} />
            </div>
          ))}
        </div>
      </section>

      {/* trips */}
      <section id="trips" className="cv-auto mx-auto max-w-[1240px] px-7 pt-32">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="dest-eyebrow">Group tours &middot; weekly departures</div>
            <h2 className="h-sans mt-3 text-[clamp(34px,4.6vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]">Signature trips</h2>
            <p className="mt-3 max-w-[560px] text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>Fixed weekly departures with clear per-person prices. Schools, families and private groups get their own quote.</p>
          </div>
          <span className="flex items-center gap-4 text-sm font-semibold" style={{ color: "var(--muted)" }}>
            <span>{trips.length} tours</span>
            <Link href="/trips" className="underline" style={{ color: "var(--ink)" }}>View all packages &rarr;</Link>
          </span>
        </div>
        <div className="tour-grid mt-9">
          {(allTours ? trips : trips.slice(0, SHOW)).map((t) => <TourCard key={t.slug} t={t} />)}
        </div>
        {trips.length > SHOW && (
          <div className="mt-9 flex justify-center">
            <button type="button" className="tour-toggle" aria-expanded={allTours}
              onClick={() => { setAllTours((a) => !a); if (allTours) document.getElementById("trips")?.scrollIntoView({ behavior: "smooth" }); }}>
              {allTours ? "Show fewer tours" : `Show all ${trips.length} tours`}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: allTours ? "rotate(180deg)" : "none" }}><path d="M6 9l6 6 6-6" /></svg>
            </button>
          </div>
        )}
      </section>

      {/* gallery */}
      <section id="gallery" data-reveal className="cv-auto mx-auto max-w-[1240px] px-7 pt-32">
        <h2 className="h-sans text-[clamp(34px,4.6vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]">Places we take you</h2>
        <p className="mt-3 max-w-[520px] text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>Lakes, passes and pine forests from our routes.</p>
        <div className="mt-9 grid auto-rows-[200px] grid-cols-2 gap-4 md:auto-rows-[240px] md:grid-cols-3">
          {gallery.map((g) => (
            <div key={g.cap} className={`tilt relative overflow-hidden rounded-[24px] bg-[#222] text-white ${g.tall ? "row-span-2" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.img} alt={`${g.cap} in ${g.area}`} width={1024} height={764} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(to top,rgba(0,0,0,.58),rgba(0,0,0,.04) 60%)" }} aria-hidden="true" />
              <div className="relative z-10 flex h-full flex-col justify-end p-5">
                <div className="h-sans text-[17px] font-semibold">{g.cap}</div>
                <div className="text-[13px] opacity-85">{g.area}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* the Anazone experience: photos of what every trip includes (lib/media.ts -> experiencePhotos) */}
      {experiencePhotos.length > 0 && (
        <section id="experience" data-reveal className="cv-auto mx-auto max-w-[1240px] px-7 pt-32">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <div className="dest-eyebrow">Every trip includes</div>
              <h2 className="h-sans mt-3 text-[clamp(34px,4.6vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]">The Anazone experience</h2>
            </div>
            <p className="max-w-[420px] text-[16px] leading-relaxed" style={{ color: "var(--muted)" }}>The ride, the room and the nights in between. Transport, stays and the moments your group will talk about later.</p>
          </div>
          <div className="exp-grid mt-9">
            {experiencePhotos.map((ph) => (
              <figure key={ph.src} className="exp-card">
                <FadeImg src={ph.src} alt={ph.alt} className="exp-img" />
                {ph.label && <figcaption className="exp-label">{ph.label}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* how to book */}
      <section id="how" className="cv-auto mx-auto max-w-[1240px] px-7 pt-32">
        <h2 className="h-sans text-center text-[clamp(40px,7vw,104px)] font-semibold leading-none tracking-[-0.03em]">How to book your trip</h2>
        <div className="overflow-hidden whitespace-nowrap py-6">
          <div className="inline-block" style={{ animation: "marq 30s linear infinite" }}>
            {[...words, ...words].map((w, i) => (
              <span key={i} className="mr-8 inline-flex items-center gap-8 text-[30px] font-medium">{w}<span style={{ color: "var(--muted)" }}>&#10022;</span></span>
            ))}
          </div>
        </div>
        <div className="mt-2 flex flex-wrap">
          <div className="flex min-w-[300px] flex-1 flex-col items-center justify-center p-8 text-center">
            <div className="h-sans text-3xl font-semibold">4 easy steps</div>
            <p className="mb-6 mt-3 max-w-[300px] text-[15px] leading-relaxed" style={{ color: "var(--muted)" }}>No payment page, no confusing forms. Just a WhatsApp chat with our team.</p>
            <a href={WA} className="rounded-full px-6 py-3.5 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>Book on WhatsApp &#8599;</a>
          </div>
          <div className="grid min-w-[300px] flex-[1.6] grid-cols-1 gap-5 sm:grid-cols-2">
            {steps.map(([n, t, d]) => (
              <div key={n} className="step">
                <div className="stepcard h-full">
                  <div className="stepnum h-sans">{n}</div>
                  <div className="steptxt">
                    <div className="mt-8 text-lg font-semibold">{t}</div>
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{d}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* customized & group trips */}
      <CustomTrips groupImage={S.groupImage} privateImage={S.privateImage} />

      {/* guest reviews + video showcase */}
      <Feedback reviews={reviews} tripNames={tripNames} videos={videos} />

      {/* real videos from the Anazone YouTube channel */}
      <section id="stories" data-reveal className="cv-auto mx-auto max-w-[1240px] px-7 pt-32">
        <h2 className="h-sans text-[clamp(34px,4.6vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]">Stories from the road</h2>
        <p className="mt-3 max-w-[520px] text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>Straight from our YouTube channel. Real trips, real groups.</p>
        <div className="vrow mt-9 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
          {videos.filter((v) => v.kind === "youtube").map((v) => <YouTubeLite key={v.id} id={v.src} title={v.title} />)}
        </div>
      </section>

      {/* stories */}
      <section data-reveal className="mx-auto max-w-[1240px] px-7 pt-28">
        <div className="flex flex-wrap gap-6">
          <div className="min-w-[260px] flex-1">
            <h3 className="h-sans text-xl font-semibold">Traveller stories</h3>
            <p className="mb-5 mt-2.5 text-[15px] leading-relaxed" style={{ color: "var(--muted)" }}>Real video reviews from our guests will sit here, pulled from our Instagram highlights.</p>
            <span className="inline-block rounded-full px-3.5 py-2 text-[13px] font-semibold" style={{ border: "1px solid var(--line)", background: "var(--card)" }}>Review video: [to be added]</span>
            <h3 className="h-sans mb-3.5 mt-14 text-lg font-semibold">Every trip includes</h3>
            <div className="flex flex-wrap gap-2 text-[13px]">
              {["Coaster transport", "Hotel stay", "Tour guide", "Meals as per package", "Sightseeing"].map((t) => (
                <span key={t} className="rounded-full px-3.5 py-2" style={{ border: "1px solid var(--line)", background: "var(--card)" }}>{t}</span>
              ))}
            </div>
          </div>
          <div className="tilt relative min-h-[380px] min-w-[300px] flex-[2] overflow-hidden rounded-[26px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/hiker-glacier.jpg" alt="Hiker walking beside a glacier in Karakoram, Gilgit-Baltistan" width={1200} height={800} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(to top,rgba(0,0,0,.55),rgba(0,0,0,0) 55%)" }} aria-hidden="true" />
            <div className="absolute bottom-5 left-5 z-10 text-white"><div className="text-xs opacity-85">Highlight</div><div className="h-sans text-xl font-semibold">Karakoram, Gilgit-Baltistan</div></div>
          </div>
          <div className="min-w-[260px] flex-1">
            <a href="https://www.youtube.com/@anazoneadventures" target="_blank" rel="noreferrer" aria-label="Watch video highlights on YouTube" className="vthumb h-[180px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://i.ytimg.com/vi/SBWfRR1gjLk/hqdefault.jpg" alt="Latest Anazone Adventures trip video" width={480} height={360} loading="lazy" />
              <span className="vglow" />
              <span className="vplay"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M8 5 L19 12 L8 19Z" fill="#fff" /></svg></span>
              <span className="vlabel">Latest trip · Watch on YouTube</span>
            </a>
            <h3 className="h-sans mb-1.5 mt-4 text-lg font-semibold">Video highlights</h3>
            <p className="mb-5 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>Watch our latest journeys from our YouTube channel.</p>
            <div className="flex flex-wrap gap-2.5">
              <a href="https://www.youtube.com/@anazoneadventures" target="_blank" rel="noreferrer" className="inline-block rounded-full px-5 py-3 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>View all on YouTube</a>
              <Link href="/blog" className="inline-block rounded-full px-5 py-3 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>Read travel blog</Link>
            </div>
          </div>
        </div>
      </section>

      <Faq faqs={faqs} />

      {/* contact form: saved to the database */}
      <section id="contact" data-reveal className="cv-auto mx-auto max-w-[1240px] px-7 pt-32">
        <div className="flex flex-wrap gap-10">
          <div className="min-w-[260px] flex-1">
            <h2 className="h-sans text-[clamp(34px,4.6vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]">Plan your trip with us</h2>
            <p className="mt-3 max-w-[420px] text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>Send your details and our team calls or messages you back the same day with a clear quote.</p>
            <div className="mt-7 grid gap-2 text-[15px]" style={{ color: "var(--muted)" }}>
              <a href={telHref()}>&#9742; {S.phone} (call or WhatsApp)</a>
              <a href={`mailto:${S.email}`}>&#9993; {S.email}</a>
              <div>{S.address}</div>
              <div className="mt-2 flex flex-wrap gap-3 text-sm font-semibold" style={{ color: "var(--ink)" }}>
                <Link href="/contact" className="underline">Full contact details</Link>
                <Link href="/offers" className="underline">Seasonal &amp; group offers</Link>
                <Link href="/about" className="underline">About Anazone</Link>
              </div>
            </div>
          </div>
          <div className="lift min-w-[300px] flex-[1.3] rounded-[26px] p-6 md:p-8" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
            <InquiryForm tripNames={tripNames} />
          </div>
        </div>
      </section>
      </main>

      <Footer />

      <WhatsAppWidget visible={showWa} tripNames={tripNames} />
    </div>
  );
}
