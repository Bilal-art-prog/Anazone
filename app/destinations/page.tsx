import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { DESTINATIONS, pageMetadata } from "@/lib/seo";
import { getDestDifficulty } from "@/lib/aeo";

export const metadata: Metadata = pageMetadata({
  title: "Northern Pakistan Destinations Guide | Anazone Adventures",
  description: "Discover Hunza, Skardu, Neelum Valley, Swat, Kalam, Naran, Kaghan, Kumrat & Fairy Meadows tours from Rawalpindi with seasonal travel advice.",
  path: "/destinations",
  keywords: ["Hunza Valley tour", "Skardu tour", "Neelum Valley tour", "Kumrat Valley tour", "Swat Kalam tour"],
});

export default function DestinationsIndexPage() {
  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-[1240px] px-6 py-12">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Destinations", path: "/destinations" }]} />
        <div className="mt-5">
          <div className="dest-eyebrow">Gilgit-Baltistan &middot; Azad Kashmir &middot; Khyber Pakhtunkhwa</div>
          <h1 className="h-sans mt-2 text-[clamp(34px,5vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]">
            Northern Pakistan Destinations
          </h1>
          <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>
            Choose a valley to explore its top highlights, best travel season, departure routes from Rawalpindi and Islamabad, and matching tour packages.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((d) => (
            <Link
              key={d.slug}
              href={`/destinations/${d.slug}`}
              className="tilt group overflow-hidden rounded-[26px]"
              style={{ background: "var(--card)", border: "1px solid var(--line)" }}
            >
              <div className="relative h-[210px] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={d.heroImg}
                  alt={d.heroAlt}
                  width={1024}
                  height={764}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  {d.region}
                </span>
              </div>
              <div className="p-5">
                <h2 className="h-sans text-xl font-semibold">{d.name}</h2>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {d.overview}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                  Explore {d.name} <span aria-hidden="true">&rarr;</span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <section className="mt-14 rounded-[28px] p-6 md:p-8" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
          <h2 className="h-sans text-2xl font-semibold">Destination Comparison Guide</h2>
          <p className="mt-1.5 text-sm" style={{ color: "var(--muted)" }}>
            Compare northern Pakistan valleys by region, typical trip length, difficulty, and best travel season.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead>
                <tr style={{ borderBottom: "2px solid var(--line)", color: "var(--muted)" }}>
                  <th className="py-2.5 pr-4 text-xs font-bold uppercase tracking-wider">Destination</th>
                  <th className="py-2.5 pr-4 text-xs font-bold uppercase tracking-wider">Region</th>
                  <th className="py-2.5 pr-4 text-xs font-bold uppercase tracking-wider">Trip Length</th>
                  <th className="py-2.5 pr-4 text-xs font-bold uppercase tracking-wider">Difficulty</th>
                  <th className="py-2.5 text-xs font-bold uppercase tracking-wider">Ideal For</th>
                </tr>
              </thead>
              <tbody>
                {DESTINATIONS.map((d) => {
                  const sp = getDestDifficulty(d.slug);
                  return (
                    <tr key={d.slug} style={{ borderBottom: "1px solid var(--line)" }}>
                      <td className="py-3 pr-4 font-semibold"><Link href={`/destinations/${d.slug}`} className="underline">{d.name}</Link></td>
                      <td className="py-3 pr-4" style={{ color: "var(--muted)" }}>{d.region}</td>
                      <td className="py-3 pr-4 whitespace-nowrap">{sp.duration}</td>
                      <td className="py-3 pr-4" style={{ color: "var(--muted)" }}>{sp.difficulty}</td>
                      <td className="py-3" style={{ color: "var(--muted)" }}>{sp.idealFor}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
