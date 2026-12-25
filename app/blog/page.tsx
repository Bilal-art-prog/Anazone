import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { BLOG_POSTS, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Northern Pakistan Travel Blog & Guides | Anazone Hub",
  description: "Practical travel tips, seasonal road guides, Skardu vs Hunza comparisons & university group trip checklists from Anazone Adventures Rawalpindi.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-[1240px] px-6 py-12">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]} />
        <div className="mt-5">
          <div className="dest-eyebrow">Travel Guides &amp; Route Advice</div>
          <h1 className="h-sans mt-2 text-[clamp(34px,5vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]">
            Northern Pakistan Travel Blog
          </h1>
          <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>
            Honest seasonal advice, route comparisons, and checklists for families, couples, and campus trip organizers departing from Rawalpindi and Islamabad.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="tilt flex flex-col overflow-hidden rounded-[26px]" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
              <Link href={`/blog/${post.slug}`} className="block h-[210px] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.img} alt={post.imgAlt} width={1024} height={764} loading="lazy" className="h-full w-full object-cover" />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                  {post.category} &middot; {post.readTime}
                </div>
                <h2 className="h-sans mt-2 text-xl font-semibold leading-snug">
                  <Link href={`/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {post.excerpt}
                </p>
                <Link href={`/blog/${post.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                  Read article <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
