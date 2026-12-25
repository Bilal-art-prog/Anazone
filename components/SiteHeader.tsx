"use client";
import { useEffect } from "react";
import Link from "next/link";
import { initFx } from "@/lib/fx";
import { greet, waLink } from "@/lib/data";
import BackButton from "@/components/BackButton";

// Header for inner pages (the home page uses the hero header). Also enables the 3D tilt effect.
export default function SiteHeader() {
  useEffect(() => initFx(), []);
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md" style={{ background: "color-mix(in srgb, var(--bg) 82%, transparent)", borderBottom: "1px solid var(--line)" }}>
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-6 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <BackButton />
          <Link href="/" aria-label="Anazone Adventures home" className="hidden sm:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Anazone Adventures" width={180} height={104} className="h-9 w-auto md:h-10" style={{ filter: "var(--logof)" }} />
          </Link>
        </div>
        <nav className="hidden gap-5 text-sm font-medium lg:flex" aria-label="Main navigation">
          <Link href="/destinations">Destinations</Link>
          <Link href="/trips">Trips</Link>
          <Link href="/schools-colleges-universities">Group Trips</Link>
          <Link href="/couples-private-trips">Private</Link>
          <Link href="/offers">Offers</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="flex items-center gap-2">
          <a href={waLink(greet + "I found your website and want to plan a trip.")} className="rounded-full bg-[var(--lime)] text-[#141613] border border-[var(--lime)] px-4 py-2.5 text-sm font-semibold md:px-5">WhatsApp</a>
        </div>
      </div>
    </header>
  );
}
