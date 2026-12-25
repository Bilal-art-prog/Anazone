import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import InquiryForm, { GROUP } from "@/components/InquiryForm";
import { getTrips } from "@/lib/db";
import { greet, includes, waLink } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: "School, College & University Trips | Anazone Adventures",
  description: "Plan supervised school, college & university educational group trips from Rawalpindi, Islamabad & Lahore to northern Pakistan. Custom quotes.",
  path: "/schools-colleges-universities",
  image: "/img/media/group-sharan.jpg",
  keywords: ["university educational trips Pakistan", "school trip Rawalpindi", "college tour northern Pakistan"],
});

export default async function SchoolsCollegesPage() {
  const trips = await getTrips();
  const groupWa = waLink(greet + "I would like a group quote for our school / college / university trip. Group size: __. Preferred dates: __.");

  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-[1240px] px-6 py-12">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Schools, Colleges & Universities", path: "/schools-colleges-universities" }]} />

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <div className="dest-eyebrow">Educational &amp; Student Group Tours</div>
            <h1 className="h-sans mt-2 text-[clamp(34px,5vw,58px)] font-semibold leading-[1.06] tracking-[-0.02em]">
              Schools, Colleges &amp; University Group Trips
            </h1>
            <p className="mt-4 text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>
              Anazone Adventures organizes supervised student and campus society tours departing from Rawalpindi, Islamabad, Lahore, and Faisalabad to Swat, Kalam, Neelum Valley, Kumrat, Hunza, and Skardu—with special group-quote discounts.
            </p>

            <div className="mt-7 overflow-hidden rounded-[26px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/media/group-sharan.jpg"
                alt="University and college group travelling together on an Anazone northern Pakistan tour"
                width={1024}
                height={768}
                className="h-[300px] w-full object-cover"
              />
            </div>

            <h2 className="h-sans mt-10 text-2xl font-semibold">Why Institutions Book With Anazone</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                ["Executive Coasters & Transport", "Dedicated AC coasters and 4x4 jeeps where mountain roads require them."],
                ["Supervised Tour Coordinators", "Experienced guides and coordinators managing check-ins, meals, and route safety."],
                ["Bonfire & Cultural Nights", "Evening bonfire, BBQ, and group activities arranged safely at vetted mountain stays."],
                ["Clear Group Discounts", "Transparent per-head quotes scaled to your student count, room sharing, and departure city."],
              ].map(([t, d]) => (
                <div key={t} className="rounded-2xl p-5" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                  <h3 className="h-sans text-lg font-semibold">{t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{d}</p>
                </div>
              ))}
            </div>

            <h2 className="h-sans mt-10 text-2xl font-semibold">Every Group Package Includes</h2>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              {includes.map((x) => (
                <span key={x} className="rounded-full px-4 py-2" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                  &#10003; {x}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href={groupWa} target="_blank" rel="noopener noreferrer" className="btn-3d">
                <span>Request Group Quote on WhatsApp</span>
              </a>
              <Link href="/trips" className="rounded-full px-5 py-3 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>
                Browse Signature Routes
              </Link>
            </div>
          </div>

          <aside className="rounded-[26px] p-6 lg:sticky lg:top-24 lg:self-start" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
            <h2 className="h-sans text-xl font-semibold">Get a Campus Group Quote</h2>
            <p className="mb-4 mt-1.5 text-sm" style={{ color: "var(--muted)" }}>
              Share your institution name, approximate student count, and target dates. We reply the same day.
            </p>
            <InquiryForm tripNames={trips.map((t) => t.name)} defaultTrip={GROUP} submitLabel="Request group quote" />
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
