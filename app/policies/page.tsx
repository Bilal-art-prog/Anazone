import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { greet, includes, waLink } from "@/lib/data";
import { site } from "@/lib/site";
import { ENTITY_DESCRIPTION, LAST_UPDATED, pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: "Booking, Changes & Group Policies | Anazone Adventures",
  description: "Read Anazone Adventures policies on WhatsApp-only booking, no online checkout, group & university discounts, date changes, and road weather updates.",
  path: "/policies",
});

export default function PoliciesPage() {
  const S = site();
  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-[960px] px-6 py-12">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Policies", path: "/policies" }]} />
        <div className="mt-5">
          <div className="dest-eyebrow">Clear Terms &middot; No Hidden Extras</div>
          <h1 className="h-sans mt-2 text-[clamp(32px,4.8vw,54px)] font-semibold leading-[1.06] tracking-[-0.02em]">
            Booking, Group &amp; Travel Policies
          </h1>
          <p className="mt-3 text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>
            {ENTITY_DESCRIPTION}
          </p>
          <p className="mt-2 text-xs font-medium" style={{ color: "var(--muted)" }}>
            Last updated: {LAST_UPDATED} &middot; By Anazone Adventures, Rawalpindi
          </p>
        </div>

        <div className="mt-10 grid gap-5">
          <section className="rounded-[24px] p-6" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
            <h2 className="h-sans text-xl font-semibold">1. WhatsApp-Only Booking &amp; No Online Payment</h2>
            <p className="mt-2 text-[15.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
              Anazone Adventures does not process payments or card checkouts on this website. Every tour inquiry is handled directly via WhatsApp (<a href={waLink(greet + "I have a question about booking.")} className="underline">{S.phone}</a>) or at our Rawalpindi office ({S.address}), where our team sends an itemized quote and confirms seat availability first.
            </p>
          </section>

          <section className="rounded-[24px] p-6" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
            <h2 className="h-sans text-xl font-semibold">2. Package Inclusions &amp; Quote Transparency</h2>
            <p className="mt-2 text-[15.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
              Every standard tour includes {includes.join(", ").toLowerCase()}. Optional 4x4 jeep excursions (for off-road spots such as Arang Kel, Ratti Gali, Deosai, or Fairy Meadows) and room-level preferences are listed clearly in your WhatsApp quote before you confirm.
            </p>
          </section>

          <section className="rounded-[24px] p-6" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
            <h2 className="h-sans text-xl font-semibold">3. Schools, Colleges &amp; University Group Discounts</h2>
            <p className="mt-2 text-[15.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
              Educational groups receive dedicated group-quote discounts calculated on headcount, trip length, pickup city, and accommodation setup. Supervised coordinators travel with student groups, and special institutional requests are agreed in writing before departure.
            </p>
          </section>

          <section className="rounded-[24px] p-6" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
            <h2 className="h-sans text-xl font-semibold">4. Date &amp; Group Size Changes</h2>
            <p className="mt-2 text-[15.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
              If your travel dates or group headcount change, message us on WhatsApp as early as possible. Our coordinators explain exactly what hotel or transport adjustments are possible before you lock in the updated schedule.
            </p>
          </section>

          <section className="rounded-[24px] p-6" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
            <h2 className="h-sans text-xl font-semibold">5. Mountain Weather &amp; Road Safety</h2>
            <p className="mt-2 text-[15.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
              Northern Pakistan mountain passes depend on seasonal snow and weather. Before any departure, our team checks road status honestly and coordinates safe route alternatives with our guides if snowfall or landslides affect a pass.
            </p>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={waLink(greet + "I would like to confirm booking details and request a quote.")} target="_blank" rel="noopener noreferrer" className="btn-3d">
            <span>Ask on WhatsApp</span>
          </a>
          <Link href="/faq" className="rounded-full px-5 py-3 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>
            Read 23 FAQs
          </Link>
          <Link href="/about" className="rounded-full px-5 py-3 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>
            About Anazone
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
