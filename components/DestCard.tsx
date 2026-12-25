"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// Image that fades in once loaded (the card's gradient shows underneath until then, or if it fails).
export function FadeImg({ src, alt, className = "", eager = false, width = 1024, height = 764 }: { src: string; alt: string; className?: string; eager?: boolean; width?: number; height?: number }) {
  const ref = useRef<HTMLImageElement>(null);
  const [ok, setOk] = useState(false);
  useEffect(() => { const i = ref.current; if (i?.complete && i.naturalWidth) setOk(true); }, [src]);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} src={src} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} decoding="async"
      onLoad={() => setOk(true)} onError={() => setOk(false)} className={`${className} ${ok ? "is-loaded" : ""}`} />
  );
}

export type DestCardProps = {
  name: string;
  sub: string;
  img: string;
  g: string;          // fallback gradient
  region: string;     // pill text
  days?: number;      // from the matched trip, if any
  href: string;
  cta: string;        // micro CTA, e.g. "Explore route"
  eager?: boolean;
};

export default function DestCard({ name, sub, img, g, region, days, href, cta, eager }: DestCardProps) {
  return (
    <Link href={href} className="dest-card" style={{ background: g }}>
      {img && <FadeImg src={img} alt={`${name}, ${sub}`} className="dest-img" eager={eager} />}
      <span className="dest-shade" aria-hidden="true" />
      <span className="dest-pill">{region}{days ? <span className="dest-pill-sep">{days} days</span> : null}</span>
      <span className="dest-go" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg>
      </span>
      <span className="dest-body">
        <span className="dest-title h-sans">{name}</span>
        <span className="dest-sub">{sub}</span>
        <span className="dest-cta">{cta} <span aria-hidden="true">&rarr;</span></span>
      </span>
    </Link>
  );
}
