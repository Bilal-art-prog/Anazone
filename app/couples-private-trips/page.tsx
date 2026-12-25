import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import InquiryForm, { PRIVATE } from "@/components/InquiryForm";
import { getTrips } from "@/lib/db";
import { greet, includes, waLink } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: "Honeymoon & Private Northern Pakistan Trips | Anazone Hub",
  description: "Custom couples, honeymoon & private family trips across Hunza, Skardu, Swat & Neelum Valley from Rawalpindi with private cars & heated rooms.",
  path: "/couples-private-trips",
  image: "/img/winter/winter-neelum-cabins.jpg",
  keywords: ["honeymoon trip northern Pakistan", "private family tour Hunza Skardu", "couples package Rawalpindi"],
});

export default async function CouplesPrivatePage() {
  const trips = await getTrips();
  const privateWa = waLink(greet + "I would like to plan a couples / private trip. Places: __. Dates: __.");

  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-[1240px] px-6 py-12">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Couples & Private Trips", path: "/couples-private-trips" }]} />

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <div className="dest-eyebrow">Honeymoons &amp; Custom Family Journeys</div>
            <h1 className="h-sans mt-2 text-[clamp(34px,5vw,58px)] font-semibold leading-[1.06] tracking-[-0.02em]">
              Couples &amp; Private Custom Trips
            </h1>
            <p className="mt-4 text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>
              Travel at your own pace with a private vehicle, dedicated driver, separate hotel rooms, and an itinerary built around your dates—from romantic winter cabin stays in Neelum and Swat to luxury valley tours in Hunza and Skardu.
            </p>

            <div className="mt-7 overflow-hidden rounded-[26px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/winter/winter-neelum-cabins.jpg"
                alt="Snow-covered timber mountain cabins in a quiet northern Pakistan valley"
                width={1024}
                height={764}
                className="h-[300px] w-full object-cover"
              />
            </div>

            <h2 className="h-sans mt-10 text-2xl font-semibold">Designed Around Your Comfort</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                ["Private Vehicle & Driver", "Sedan, Grand Cabin, or 4x4 Prado/SUV reserved exclusively for your couple or family."],
                ["Separate Heated Rooms", "Clean, scenic accommodations selected for privacy, heating in winter, and mountain views."],
                ["Flexible Daily Pace", "Stop for photos, tea, or extra rest whenever you choose—no fixed group bus schedule."],
                ["24/7 Team Support", "Based in Rawalpindi with round-the-clock phone and WhatsApp assistance throughout your journey."],
              ].map(([t, d]) => (
                <div key={t} className="rounded-2xl p-5" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                  <h3 className="h-sans text-lg font-semibold">{t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{d}</p>
                </div>
              ))}
            </div>

            <h2 className="h-sans mt-10 text-2xl font-semibold">What We Arrange</h2>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              {includes.map((x) => (
                <span key={x} className="rounded-full px-4 py-2" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                  &#10003; {x}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href={privateWa} target="_blank" rel="noopener noreferrer" className="btn-3d">
                <span>Plan Custom Trip on WhatsApp</span>
              </a>
              <Link href="/#schools" className="rounded-full px-5 py-3 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>
                Open Interactive Trip Builder
              </Link>
            </div>
          </div>

          <aside className="rounded-[26px] p-6 lg:sticky lg:top-24 lg:self-start" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
            <h2 className="h-sans text-xl font-semibold">Plan Your Private Trip</h2>
            <p className="mb-4 mt-1.5 text-sm" style={{ color: "var(--muted)" }}>
              Tell us your preferred destinations, number of guests, and dates—no payment needed now.
            </p>
            <InquiryForm tripNames={trips.map((t) => t.name)} defaultTrip={PRIVATE} submitLabel="Request custom trip" />
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
