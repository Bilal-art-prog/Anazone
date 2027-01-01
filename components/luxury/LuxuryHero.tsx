"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { heroConfig as H, type FeaturedTrip, type TrustMetrics } from "./heroConfig";
import { site } from "@/lib/site";
import "./luxury-hero.css";

type Props = {
  featured?: FeaturedTrip | null;
  trust?: TrustMetrics | null;
};

// ---------- icons ----------
const Arrow = ({ dir = "down-right", size = 16 }: { dir?: "down-right" | "up-right" | "right"; size?: number }) => {
  const rot = dir === "up-right" ? -90 : dir === "right" ? -45 : 0;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: `rotate(${rot}deg)` }} aria-hidden="true">
      <path d="M7 7l10 10M17 8v9H8" />
    </svg>
  );
};
const Star = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" /></svg>
);
const Pin = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
const Mark = () => (
  <svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
    <circle cx="16" cy="16" r="14.5" />
    <path d="M5 22l7-9 4 5 3-4 8 8" />
    <circle cx="21.5" cy="9.5" r="2" />
  </svg>
);

const initials = (n: string) => n.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("") || "?";
const AV_COLORS = ["#c9a27a", "#7fa6bf", "#9fc59a", "#d08b7a"];
const reducedMotion = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function LuxuryHero({ featured = null, trust = null }: Props) {
  // static layout config + admin-edited content (headline, copy, background, cutout)
  const S = site();
  const C = {
    ...H,
    headline: S.heroHeadline.split("\n").map((l) => l.trim()).filter(Boolean),
    supportCopy: S.heroSupport,
    images: { ...H.images, background: S.heroBackground || H.images.background, foreground: S.heroForeground },
  };
  const [menu, setMenu] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // 1) pointer parallax (mouse only)
  useEffect(() => {
    const el = stage.current;
    if (!el || !matchMedia("(hover: hover)").matches || reducedMotion()) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        el.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
    };
    const leave = () => { el.style.setProperty("--px", "0"); el.style.setProperty("--py", "0"); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, []);

  // 2) scroll reveal: the hero is pinned (sticky) for an extra stretch of scroll (--lx-pin). During that stretch
  //    ANAZONE rises smoothly from behind the peaks while the mountains stay put.
  //    All layout metrics are cached on mount & resize (zero getComputedStyle / layout thrashing during scroll).
  useEffect(() => {
    const el = stage.current, tr = track.current;
    if (!el || !tr) return;
    if (reducedMotion()) {
      el.style.setProperty("--lx-rise", "0px");
      el.style.setProperty("--lx-reveal", "1");
      return;
    }

    let factor = 0.15;
    let stageH = 0;
    let pinH = 1;
    let trackTop = 0;
    let cur = -1;
    let raf = 0;
    let lastP = 0;

    const measure = () => {
      const cs = getComputedStyle(el);
      factor = parseFloat(cs.getPropertyValue("--lx-rise-factor")) || 0.15;
      stageH = el.offsetHeight || window.innerHeight;
      const pinVal = parseFloat(getComputedStyle(tr, "::after").height);
      pinH = pinVal > 10 ? pinVal : Math.max(1, stageH * H.revealScroll);
      trackTop = tr.getBoundingClientRect().top + window.scrollY;
    };

    const getTarget = () => {
      const scrolled = window.scrollY - trackTop;
      const p = Math.min(1, Math.max(0, scrolled / pinH));
      lastP = p;
      const eased = 1 - (1 - p) * (1 - p);
      return (1 - eased) * stageH * factor;
    };

    const apply = (val: number, p: number) => {
      el.style.setProperty("--lx-rise", `${val.toFixed(1)}px`);
      // second half of the pin: the in-front copy fades in subtly so every letter ends up crisp & readable
      el.style.setProperty("--lx-reveal", Math.min(1, Math.max(0, (p - 0.42) / 0.45)).toFixed(3));
    };

    const tick = () => {
      const t = getTarget();
      cur = cur < 0 ? t : cur + (t - cur) * 0.18;
      if (Math.abs(t - cur) <= 0.35) {
        cur = t;
        apply(cur, lastP);
        raf = 0;
      } else {
        apply(cur, lastP);
        raf = requestAnimationFrame(tick);
      }
    };

    const kick = () => {
      // Skip work once completely scrolled past the hero pin + stage
      if (window.scrollY > trackTop + pinH + stageH && cur === 0 && lastP >= 1) return;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onResize = () => {
      measure();
      cur = getTarget();
      apply(cur, lastP);
    };

    measure();
    cur = getTarget();
    apply(cur, lastP);

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // 3) card video: start playing after initial paint/LCP so mobile bandwidth isn't blocked
  useEffect(() => {
    const v = video.current;
    if (!v || reducedMotion()) return;
    let started = false;
    const go = () => {
      if (started) return;
      started = true;
      void v.play().catch(() => {});
    };
    const t = setTimeout(go, 2400);
    window.addEventListener("pointerdown", go, { once: true, passive: true });
    window.addEventListener("scroll", go, { once: true, passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("pointerdown", go);
      window.removeEventListener("scroll", go);
    };
  }, []);

  // 4) 3D tilt + glare on the featured card (mouse only, max ±6deg)
  useEffect(() => {
    const el = card.current;
    if (!el || !matchMedia("(hover: hover)").matches || reducedMotion()) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.classList.add("is-tilting");
        el.style.setProperty("--lx-ry", `${((x - 0.5) * 12).toFixed(2)}deg`);
        el.style.setProperty("--lx-rx", `${((0.5 - y) * 12).toFixed(2)}deg`);
        el.style.setProperty("--lx-gx", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--lx-gy", `${(y * 100).toFixed(1)}%`);
      });
    };
    const leave = () => {
      cancelAnimationFrame(raf);
      el.classList.remove("is-tilting");
      el.style.setProperty("--lx-rx", "0deg");
      el.style.setProperty("--lx-ry", "0deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, []);

  const showTrust = !!trust && trust.count > 0;
  const bgImg = C.images.background;
  const bgMob = bgImg === "/img/hunza-valley.webp" ? "/img/hunza-valley-m.webp" : bgImg;
  const fg = C.images.foreground;
  const fgMob = fg === "/img/hunza-valley-foreground.webp" ? "/img/hunza-valley-foreground-m.webp" : fg;
  const stageVars = {
    ["--lx-bg-desktop" as string]: `url(${bgImg})`,
    ["--lx-bg-mobile" as string]: `url(${bgMob})`,
    ["--lx-fg-desktop" as string]: fg ? `url(${fg})` : "none",
    ["--lx-fg-mobile" as string]: fgMob ? `url(${fgMob})` : "none",
  } as React.CSSProperties;

  return (
    <div className="lx-canvas">
      <div ref={track} className="lx-track">
      <section ref={stage} className="lx-stage" style={stageVars} aria-label={`${C.brand.name} travel`}>
        {/* depth sandwich: 1 photo  ->  2 ANAZONE text  ->  3 peaks cutout (hides the text's lower part) */}
        <div className="lx-layer lx-bg lx-back" aria-hidden="true" />
        <div className="lx-watermark" aria-hidden="true"><span>{C.brand.watermark}</span></div>
        {fg ? (
          <div className="lx-layer lx-bg lx-front" aria-hidden="true" />
        ) : (
          <div
            className="lx-layer lx-bg lx-front lx-front-mask"
            aria-hidden="true"
            style={{ backgroundImage: `url(${bgImg})`, ["--ridge-a" as string]: `${C.images.ridgeStart}%`, ["--ridge-b" as string]: `${C.images.ridgeEnd}%` }}
          />
        )}
        <div className="lx-watermark lx-watermark-front" aria-hidden="true"><span>{C.brand.watermark}</span></div>
        <div className="lx-layer lx-shade" aria-hidden="true" />

        {/* nav */}
        <header className="lx-nav lx-in" style={{ ["--d" as string]: "0s" }}>
          <Link href={C.brand.homeHref} className="lx-brand" aria-label={`${C.brand.name} home`}>
            {C.brand.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={C.brand.logo} alt="" width={34} height={34} className="lx-logo"
                style={{ animationDuration: `${C.brand.logoSpinSeconds}s`, animationName: C.brand.logoSpinSeconds ? undefined : "none" }} />
            ) : (
              <Mark />
            )}
            <span>{C.brand.name}</span>
          </Link>
          <nav className="lx-links" aria-label="Main">
            {C.nav.map((n) => <Link key={n.label} href={n.href} className="lx-link">{n.label}</Link>)}
          </nav>
          <div className="lx-nav-right">
            <Link href={C.bookCta.href} className="lx-book">
              <span>{C.bookCta.label}</span>
              <span className="lx-book-badge"><Arrow /></span>
            </Link>
            <button className="lx-burger" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
              <span /><span />
            </button>
          </div>
          {menu && (
            <nav className="lx-menu" aria-label="Mobile">
              {C.nav.map((n) => <Link key={n.label} href={n.href} onClick={() => setMenu(false)}>{n.label}</Link>)}
            </nav>
          )}
        </header>

        {/* content grid: left headline / center card / right trust badge */}
        <div className="lx-grid">
          <div className="lx-left">
            <h1 className="lx-title">
              {C.headline.map((line, i) => (
                <span key={line} className="lx-in" style={{ ["--d" as string]: `${0.15 + i * 0.1}s` }}>{line}</span>
              ))}
            </h1>
            <div className="lx-cta-row lx-in" style={{ ["--d" as string]: ".5s" }}>
              <Link href={C.primaryCta.href} className="lx-btn">{C.primaryCta.label}</Link>
              <Link href={C.primaryCta.href} className="lx-circle" aria-label={C.primaryCta.label}><Arrow size={18} /></Link>
            </div>
          </div>

          <div className="lx-center">
            {featured && (
              <div className="lx-in" style={{ ["--d" as string]: ".35s" }}>
                <article ref={card} className="lx-card">
                  <Link href={featured.href} className="lx-card-media">
                    <span className="sr-only">{featured.name} trip</span>
                    {featured.video ? (
                      <video
                        ref={video}
                        src={featured.video}
                        poster={featured.poster}
                        muted loop playsInline preload="none"
                        aria-hidden="true"
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={featured.image} alt={`${featured.name} trip`} width={720} height={864} style={{ objectPosition: C.images.featuredPosition }} loading="eager" />
                    )}
                    <div className="lx-card-cap">
                      {featured.rating != null ? (
                        <span className="lx-num"><Star /> {featured.rating.toFixed(1)}</span>
                      ) : (
                        <span>{featured.days} days</span>
                      )}
                      <span><Pin /> {featured.location}</span>
                    </div>
                  </Link>
                  <div className="lx-card-foot">
                    <h2>{featured.name}<small>{featured.days}-day escape</small></h2>
                    <Link href={featured.href} className="lx-card-go" aria-label={`View ${featured.name}`}><Arrow dir="right" size={16} /></Link>
                  </div>
                  <span className="lx-glare" aria-hidden="true" />
                </article>
              </div>
            )}
            <p className="lx-support lx-in" style={{ ["--d" as string]: ".55s" }}>{C.supportCopy}</p>
          </div>

          <div className="lx-right">
            {showTrust && (
              <aside className="lx-trust lx-in" style={{ ["--d" as string]: ".65s" }} aria-label="Guest rating">
                <div className="lx-trust-top">
                  <div className="lx-avatars" aria-hidden="true">
                    {trust!.names.slice(0, 3).map((n, i) => (
                      <span key={i} style={{ background: AV_COLORS[i % AV_COLORS.length] }}>{initials(n)}</span>
                    ))}
                  </div>
                  <div className="lx-score lx-num">{trust!.average.toFixed(1)}<small>/5</small></div>
                </div>
                <p>{C.trustCopy(trust!.count)}</p>
              </aside>
            )}
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
