import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import InquiryForm from "@/components/InquiryForm";
import { getTrips } from "@/lib/db";
import { greet, waLink } from "@/lib/data";
import { site, telHref } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: "Contact Anazone Adventures Rawalpindi | Book on WhatsApp",
  description: "Visit Office No. 6, Al-Mustafa Plaza, Satellite Town, 6th Road, Rawalpindi or message 0314-9335187 on WhatsApp 24/7 for northern Pakistan quotes.",
  path: "/contact",
});

export default async function ContactPage() {
  const S = site();
  const trips = await getTrips();

  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-[1240px] px-6 py-12">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />

        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <div className="dest-eyebrow">Open 24 Hours &middot; Same-Day Quote</div>
            <h1 className="h-sans mt-2 text-[clamp(34px,5vw,58px)] font-semibold leading-[1.06] tracking-[-0.02em]">
              Contact Anazone Adventures
            </h1>
            <p className="mt-3 text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>
              Reach our Rawalpindi team by phone, WhatsApp, email, or visit our office in Satellite Town to plan a group, university, or private trip.
            </p>

            <div className="mt-8 grid gap-4">
              <div className="rounded-2xl p-5" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Office Address</div>
                <div className="mt-1.5 text-[16px] font-semibold">{S.address}</div>
              </div>
              <div className="rounded-2xl p-5" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Phone &amp; WhatsApp</div>
                <a href={telHref()} className="mt-1.5 block text-[16px] font-semibold hover:underline">
                  {S.phone} (+92 314 9335187)
                </a>
                <a
                  href={waLink(greet + "I found your website and want to plan a trip.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex rounded-full px-4 py-2 text-xs font-bold text-[#141613]"
                  style={{ background: "var(--lime)" }}
                >
                  Chat on WhatsApp &rarr;
                </a>
              </div>
              <div className="rounded-2xl p-5" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Email</div>
                <a href={`mailto:${S.email}`} className="mt-1.5 block text-[16px] font-semibold hover:underline">
                  {S.email}
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-[26px] p-6 md:p-8" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
            <h2 className="h-sans text-2xl font-semibold">Send an Inquiry</h2>
            <p className="mb-5 mt-1.5 text-sm" style={{ color: "var(--muted)" }}>
              Your inquiry is saved directly for our team, with an instant WhatsApp option once submitted.
            </p>
            <InquiryForm tripNames={trips.map((t) => t.name)} submitLabel="Send request" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
