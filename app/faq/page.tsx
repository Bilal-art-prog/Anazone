import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getFaqs } from "@/lib/db";
import { greet, waLink } from "@/lib/data";
import { AEO_FAQ_GROUPS, faqPageSchema, type FaqGroup } from "@/lib/aeo";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: "Northern Pakistan Tour FAQs & Booking | Anazone Adventures",
  description: "Answers about booking on WhatsApp, what every Anazone package includes, school group discounts, private trips, best seasons & our Rawalpindi office.",
  path: "/faq",
});

export default async function FaqPage() {
  const dbFaqs = await getFaqs();
  const known = new Set(AEO_FAQ_GROUPS.flatMap((g) => g.items.map((i) => i.q.toLowerCase())));
  const extra = dbFaqs.filter((f) => !known.has(f.q.toLowerCase())).map((f) => ({ q: f.q, a: f.a }));
  const groups: FaqGroup[] = extra.length ? [...AEO_FAQ_GROUPS, { category: "More Questions", items: extra }] : AEO_FAQ_GROUPS;
  const allItems = groups.flatMap((g) => g.items);
  const schema = faqPageSchema(allItems);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <SiteHeader />
      <main className="mx-auto max-w-[1240px] px-6 py-12">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }]} />
        <h1 className="h-sans mt-5 text-[clamp(34px,5vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 max-w-[680px] text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>
          Direct answers to {allItems.length} common questions about Anazone Adventures—booking on WhatsApp, group discounts, private tours, seasonal road access, inclusions, and our Rawalpindi office.
        </p>

        <nav aria-label="FAQ topics" className="mt-6 flex flex-wrap gap-2">
          {groups.map((g, idx) => (
            <a
              key={g.category}
              href={`#faq-cat-${idx}`}
              className="rounded-full px-3.5 py-2 text-xs font-semibold"
              style={{ background: "var(--card)", border: "1px solid var(--line)" }}
            >
              {g.category}
            </a>
          ))}
        </nav>

        <div className="mt-10 grid gap-10">
          {groups.map((group, idx) => (
            <section key={group.category} id={`faq-cat-${idx}`} className="scroll-mt-24">
              <h2 className="h-sans text-2xl font-semibold">{group.category}</h2>
              <div className="mt-4 grid gap-3">
                {group.items.map((item) => (
                  <article key={item.q} className="rounded-2xl p-5" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
                    <h3 className="h-sans text-lg font-semibold leading-snug">{item.q}</h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
                      {item.a}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-12 rounded-[26px] p-7" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
          <h2 className="h-sans text-xl font-semibold">Still have a question for our Rawalpindi team?</h2>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            Message us on WhatsApp at 0314-9335187 or browse our packages and destination guides.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={waLink(greet + "I have a question about booking a trip with Anazone Adventures.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d"
            >
              <span>Ask on WhatsApp</span>
            </a>
            <Link href="/trips" className="rounded-full px-5 py-3 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>
              Browse Tour Packages
            </Link>
            <Link href="/contact" className="rounded-full px-5 py-3 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>
              Contact Rawalpindi Office
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
