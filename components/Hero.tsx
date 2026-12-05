"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { waLink, greet } from "@/lib/data";

const WA = waLink(greet + "I found your website and want to plan a trip.");
const WA_QUOTE = waLink("Hi, I want to get a quote for Skardu + Hunza trip.");
const goTrips = (e: React.MouseEvent) => {
  e.preventDefault();
  const el = document.getElementById("trips");
  if (!el) return;
  const lenis = (window as unknown as { lenis?: { scrollTo: (t: Element, o?: object) => void } }).lenis;
  if (lenis) lenis.scrollTo(el, { offset: -20, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
};
const WA_TRIP = waLink(greet + "I am interested in the Skardu + Hunza 8-day trip. Please share the quote and next departure date. Group size: __.");

gsap.registerPlugin(ScrollTrigger);

const stars = Array.from({ length: 80 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 999 + n * 7.7) * 10000) % 1 + 1) % 1;
  return { x: r(1) * 100, y: r(2) * 55, s: 1 + r(3) * 2, d: r(4) * 4 };
});

export default function Hero({ night, onToggle }: { night: boolean; onToggle: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const chap = useRef<HTMLDivElement>(null);
  const vig = useRef<HTMLDivElement>(null);
  const reel = useRef<HTMLDivElement>(null);
  const brand = useRef<HTMLDivElement>(null);
  const fg = useRef<HTMLDivElement>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const f = () => setMobile(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: wrap.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
      tl.fromTo(frame.current, { clipPath: "inset(16px round 32px)" }, { clipPath: "inset(0px round 0px)", ease: "none", duration: 0.25 }, 0)
        .to([media.current, fg.current].filter(Boolean), { scale: 1.35, yPercent: -6, ease: "none", duration: 1 }, 0)
        // ANAZONE rises from behind the peaks, turns from outline to solid, then drifts away
        .fromTo(brand.current, { yPercent: 38, scale: 0.9, "--fill": 0, "--stroke": 0.55 }, { yPercent: -62, scale: 1.04, "--fill": 1, "--stroke": 0, ease: "power3.out", duration: 0.32 }, 0)
        .to(brand.current, { yPercent: -90, autoAlpha: 0, ease: "power2.in", duration: 0.12 }, 0.34)
        .to(head.current, { yPercent: -50, opacity: 0, ease: "none", duration: 0.3 }, 0)
        .to(bottom.current, { y: 120, autoAlpha: 0, ease: "none", duration: 0.25 }, 0)
        .to(reel.current, { yPercent: -10, scale: 1.08, ease: "none", duration: 0.32 }, 0)
        .to(reel.current, { opacity: 0, ease: "none", duration: 0.1 }, 0.22)
        .to(vig.current, { opacity: 0.6, ease: "none", duration: 0.6 }, 0.2)
        .fromTo(chap.current, { autoAlpha: 0, y: 90 }, { autoAlpha: 1, y: 0, ease: "none", duration: 0.2 }, 0.4)
        .to(chap.current, { autoAlpha: 0, y: -90, ease: "none", duration: 0.12 }, 0.88);
    }, wrap);
    return () => ctx.revert();
  }, []);

  const nightFilter = "brightness(.38) saturate(.75) hue-rotate(188deg) contrast(1.15)";

  return (
    <>
      <div ref={wrap} className="relative" style={{ height: "340vh" }}>
        <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: "var(--bg)" }}>
          <div ref={frame} className="absolute inset-0 overflow-hidden text-white" style={{ clipPath: "inset(16px round 32px)", background: "#0b1220" }}>
            <div ref={media} className="absolute inset-0 will-change-transform">
              {mobile ? (
                <video
                  src="/videos/hero.mp4" poster="/videos/poster.jpg"
                  autoPlay muted loop playsInline preload="auto"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ filter: night ? nightFilter : "none", transition: "filter .7s" }}
                />
              ) : (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/img/hunza-valley.jpg" alt="" className="kb absolute inset-0 h-full w-full object-cover" style={{ filter: night ? nightFilter : "none", transition: "filter .7s" }} />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/img/passu-cones.jpg" alt="" className="kb xf absolute inset-0 h-full w-full object-cover" style={{ filter: night ? nightFilter : "none", transition: "filter .7s" }} />
                </>
              )}
            </div>

            {/* ANAZONE behind the mountains: text sits between the photo and a masked copy of the same photo */}
            <div className="pointer-events-none absolute inset-x-0 top-[38%] flex justify-center overflow-hidden px-[4vw] md:top-[36%]" style={{ paddingTop: "40vh", marginTop: "-40vh" }} aria-hidden="true">
              <div ref={brand} className="hero-brand will-change-transform">ANAZONE</div>
            </div>
            {!mobile && (
              <div ref={fg} className="hero-fg pointer-events-none absolute inset-0 will-change-transform" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/hunza-valley.jpg" alt="" className="kb absolute inset-0 h-full w-full object-cover" style={{ filter: night ? nightFilter : "none", transition: "filter .7s" }} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/passu-cones.jpg" alt="" className="kb xf absolute inset-0 h-full w-full object-cover" style={{ filter: night ? nightFilter : "none", transition: "filter .7s" }} />
              </div>
            )}

            <div className="pointer-events-none absolute inset-0 transition-opacity duration-700" style={{ opacity: night ? 1 : 0 }}>
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,rgba(4,8,24,.65),rgba(8,16,48,.3) 55%,rgba(3,6,16,.55))" }} />
              {stars.map((s, i) => (
                <span key={i} className="absolute rounded-full bg-white" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animation: `twinkle 3.6s ease-in-out ${s.d}s infinite` }} />
              ))}
              <div className="absolute rounded-full" style={{ right: "34%", top: "12%", width: 64, height: 64, background: "#f4f1e6", boxShadow: "0 0 90px 30px rgba(244,241,230,.28)" }} />
            </div>

            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,rgba(0,0,0,.4),rgba(0,0,0,0) 40%,rgba(0,0,0,.5))" }} />
            <div className="absolute inset-0 hidden md:block" style={{ background: "linear-gradient(90deg,rgba(0,0,0,.5),rgba(0,0,0,0) 60%)" }} />
            <div ref={vig} className="absolute inset-0 opacity-0" style={{ background: "radial-gradient(ellipse at center,rgba(0,0,0,.05),rgba(0,0,0,.75))" }} />

            {/* desktop: portrait video reel card */}
            {!mobile && (
              <div ref={reel} className="absolute right-[7vw] top-1/2 z-10 -translate-y-1/2">
                <div className="reelfloat relative overflow-hidden rounded-[30px]" style={{ height: "min(66vh,620px)", aspectRatio: "9/16", border: "1px solid rgba(255,255,255,.4)", boxShadow: "0 40px 90px rgba(0,0,0,.55)" }}>
                  <video
                    src="/videos/hero.mp4" poster="/videos/poster.jpg"
                    autoPlay muted loop playsInline preload="auto"
                    className="h-full w-full object-cover"
                    style={{ filter: night ? "brightness(.6) saturate(.85) hue-rotate(185deg)" : "none", transition: "filter .7s" }}
                  />
                  {/* brand wordmark in the sky band, above the peak (peak sits ~9% from the top of this clip) */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-[16%]" style={{ background: "linear-gradient(180deg,rgba(8,20,40,.28),rgba(8,20,40,0))" }} />
                  <div className="reel-brand pointer-events-none absolute inset-x-0 top-[3.2%] text-center">
                    <span className="h-sans font-semibold uppercase text-white">ANAZONE</span>
                  </div>
                </div>
              </div>
            )}

            {/* headline */}
            <div ref={head} className="absolute inset-x-0 top-[20svh] z-20 flex flex-col items-center px-6 text-center md:items-start md:px-[8vw] md:text-left">
              <div className="glass rounded-full px-5 py-2 text-sm">Northern Pakistan, from sunrise to starlight</div>
              <h1 className="h-sans mt-6 text-[clamp(42px,6.4vw,96px)] font-light leading-[1.02] tracking-[-0.025em]" style={{ textShadow: "0 4px 30px rgba(0,0,0,.4)" }}>
                Wake up above<br />
                <span className="h-serif text-[1.08em]">the clouds.</span>
              </h1>
              <p className="mt-6 hidden max-w-[460px] text-[17px] leading-relaxed text-white/90 md:block">Group, school and private trips to Hunza, Skardu, Swat and Neelum, with trusted hotels and a team on call 24/7.</p>
            </div>

            {/* bottom */}
            <div ref={bottom} className="absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-end justify-between gap-6 px-6 pb-8 md:px-[8vw] md:pb-10">
              <div className="max-w-sm">
                <div className="h-sans text-[20px] font-semibold md:text-[22px]">Skardu + Hunza, 8 days</div>
                <div className="mt-1 text-[15px] opacity-90">Next trip: [DATE]</div>
                <div className="mt-4 flex items-center gap-3">
                  <a href={WA_QUOTE} target="_blank" rel="noopener noreferrer" onClick={(e) => { e.preventDefault(); window.open(WA_QUOTE, "_blank", "noopener,noreferrer"); }} className="hero-btn rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#14161c]">Get a quote</a>
                  <a href="#trips" onClick={goTrips} className="hero-btn glass rounded-full px-6 py-3.5 text-sm font-semibold">See trips</a>
                </div>
              </div>
              <div className="hidden items-center gap-3 text-sm opacity-90 md:flex"><span className="inline-block h-9 w-[1.5px] bg-white/70" style={{ animation: "twinkle 2s infinite" }} />Scroll</div>
            </div>

            {/* chapter 2 */}
            <div ref={chap} className="pointer-events-none invisible absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center opacity-0">
              <div className="text-sm font-semibold uppercase tracking-[.16em] text-[#ffd9b8]">Chapter one</div>
              <h2 className="h-sans mt-4 text-[clamp(36px,6vw,86px)] font-light leading-[1.05] tracking-[-0.025em]">
                Eight days.<br /><span className="h-serif">One road.</span> The whole north.
              </h2>
              <a href={WA_TRIP} target="_blank" rel="noopener noreferrer" className="pointer-events-auto mt-8 rounded-full bg-[#18181B] text-[#D4A373] border border-[#D4A373]/60 px-8 py-4 font-semibold">Plan this trip</a>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-4 md:px-4 md:pt-6">
        <div className="flex w-full max-w-[1280px] items-center justify-between gap-2 rounded-full px-3 py-2 pl-5 text-white" style={{ background: "rgba(10,14,24,.72)", border: "1px solid rgba(255,255,255,.22)", backdropFilter: "blur(16px)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Anazone Adventures" className="h-9 w-auto md:h-10" />
          <nav className="hidden gap-6 text-sm font-medium lg:flex">
            <a href="#places">Places</a><a href="#trips">Trips</a><a href="#stories">Stories</a><a href="#how">How to book</a><a href="#schools">Schools</a><a href="#faq">FAQ</a><a href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={onToggle} aria-label="Toggle day and night" className="rounded-full px-3.5 py-2 text-[13px] font-semibold" style={{ background: "rgba(255,255,255,.16)", border: "1px solid rgba(255,255,255,.35)" }}>
              {night ? "☀ Day" : "☾ Night"}
            </button>
            <a href={WA} className="rounded-full bg-[#18181B] text-[#D4A373] border border-[#D4A373]/60 px-4 py-2.5 text-sm font-semibold md:px-5">WhatsApp</a>
          </div>
        </div>
      </div>
    </>
  );
}
