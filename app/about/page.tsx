import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { greet, includes, waLink } from "@/lib/data";
import { site, telHref } from "@/lib/site";
import { BRAND_CLARIFICATION, ENTITY_DESCRIPTION, LAST_UPDATED, pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: "About Anazone Adventures | Rawalpindi Tour Operator",
  description: "Anazone Adventures (anazonehub.com) is a Rawalpindi-based northern Pakistan tour operator for Skardu, Hunza, Neelum, Kumrat, Swat & Naran trips.",
  path: "/about",
});

// TODO: Replace team/owner placeholder below once real founder & coordinator names are supplied.
const LEADERSHIP_PLACEHOLDER = "Managed by the Anazone Adventures operations team in Rawalpindi (team/founder names: TODO — add real names when provided).";

const TRIP_VIDEOS = [
  { id: "SBWfRR1gjLk", title: "120+ happy faces at Sharan, only with Anazone" },
  { id: "w-1APfMdBHw", title: "A memorable night of 2k26!" },
  { id: "X6gtlLIkXL0", title: "One day. One valley. Countless memories!" },
  { id: "pRqjl4v9iXQ", title: "They came as guests, but left as family" },
];

export default function AboutPage() {
  const S = site();
  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-[1240px] px-6 py-12">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
        <div className="mt-5 grid gap-10 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <div className="dest-eyebrow">Your Trip, Your Way &middot; Only with Anazone</div>
            <h1 className="h-sans mt-2 text-[clamp(34px,5vw,58px)] font-semibold leading-[1.06] tracking-[-0.02em]">
              About Anazone Adventures
            </h1>
            <p className="mt-4 text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>
              {ENTITY_DESCRIPTION}
            </p>
            <p className="mt-3 rounded-2xl px-4 py-3 text-sm font-medium" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
              {BRAND_CLARIFICATION}
            </p>
            <p className="mt-4 text-[16px] leading-relaxed" style={{ color: "var(--muted)" }}>
              Instead of automated checkout carts, every journey begins with a direct conversation on WhatsApp or at our 24-hour Rawalpindi office—so families, university societies, and couples receive honest road guidance, clear inclusions, and transparent quotes. {LEADERSHIP_PLACEHOLDER}
            </p>

            <h2 className="h-sans mt-10 text-2xl font-semibold">What Every Trip Includes</h2>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              {includes.map((x) => (
                <span key={x} className="rounded-full px-4 py-2" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                  &#10003; {x}
                </span>
              ))}
            </div>

            <h2 className="h-sans mt-10 text-2xl font-semibold">Real Trip Videos from Our YouTube Channel</h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {TRIP_VIDEOS.map((v) => (
                <li key={v.id}>
                  <a
                    href={`https://www.youtube.com/watch?v=${v.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-2xl p-4 text-sm font-semibold hover:underline"
                    style={{ background: "var(--card)", border: "1px solid var(--line)" }}
                  >
                    &#9654; {v.title} &rarr;
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={waLink(greet + "I would like to know more about planning a trip with Anazone Adventures.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d"
              >
                <span>Message on WhatsApp</span>
              </a>
              <Link href="/policies" className="rounded-full px-5 py-3 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>
                Booking &amp; Group Policies
              </Link>
              <Link href="/trips" className="rounded-full px-5 py-3 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>
                View Tour Packages
              </Link>
            </div>
            <p className="mt-6 text-xs" style={{ color: "var(--muted)" }}>Last updated: {LAST_UPDATED}</p>
          </div>

          <aside className="grid content-start gap-4 rounded-[26px] p-6" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/winter/winter-hunza-bridge.jpg"
              alt="Snowy mountains and river bridge in northern Pakistan"
              width={1024}
              height={764}
              className="h-[220px] w-full rounded-2xl object-cover"
            />
            <h2 className="h-sans text-xl font-semibold">Rawalpindi Office &amp; Support</h2>
            <div className="grid gap-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              <div><strong style={{ color: "var(--ink)" }}>Address:</strong> {S.address}</div>
              <div><strong style={{ color: "var(--ink)" }}>Phone / WhatsApp:</strong> <a href={telHref()} className="underline">{S.phone}</a> (+92 314 9335187)</div>
              <div><strong style={{ color: "var(--ink)" }}>Email:</strong> <a href={`mailto:${S.email}`} className="underline">{S.email}</a></div>
              <div><strong style={{ color: "var(--ink)" }}>Guest Reviews:</strong> Verified guest reviews are published directly on our homepage after moderation.</div>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
