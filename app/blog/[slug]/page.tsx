import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { greet, waLink } from "@/lib/data";
import { absUrl, BLOG_POSTS, blogBySlug, BRAND_NAME, pageMetadata } from "@/lib/seo";

type P = { params: { slug: string } };

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: P): Metadata {
  const post = blogBySlug(params.slug);
  if (!post) return { title: "Article Not Found | Anazone Adventures" };
  return pageMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    image: post.img,
    type: "article",
  });
}

export default function BlogPostPage({ params }: P) {
  const post = blogBySlug(params.slug);
  if (!post) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: absUrl(post.img),
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: BRAND_NAME, logo: { "@type": "ImageObject", url: absUrl("/icons/icon-512x512.png") } },
    mainEntityOfPage: absUrl(`/blog/${post.slug}`),
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <SiteHeader />
      <main className="mx-auto max-w-[900px] px-6 py-12">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]} />

        <div className="mt-5 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>
          {post.category} &middot; {post.readTime} &middot; Last updated {post.date}
        </div>
        <h1 className="h-sans mt-2 text-[clamp(30px,4.6vw,50px)] font-semibold leading-[1.08] tracking-[-0.02em]">
          {post.title}
        </h1>
        <p className="mt-2 text-sm font-medium" style={{ color: "var(--muted)" }}>
          By {post.author}
        </p>
        <p className="mt-3 text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>
          {post.excerpt}
        </p>

        <div className="mt-7 overflow-hidden rounded-[26px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.img} alt={post.imgAlt} width={1024} height={764} className="h-[340px] w-full object-cover" />
        </div>

        <article className="mt-10 grid gap-8">
          {post.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="h-sans text-2xl font-semibold">{sec.heading}</h2>
              <div className="mt-3 grid gap-3 text-[16px] leading-relaxed" style={{ color: "var(--muted)" }}>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </article>

        <div className="mt-12 rounded-[26px] p-7" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
          <h2 className="h-sans text-xl font-semibold">Need dates or a custom quote?</h2>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            Share your group size and travel month on WhatsApp and our Rawalpindi team will share a transparent quote.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={waLink(greet + `I read "${post.title}" and would like a quote for a northern Pakistan trip.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d"
            >
              <span>Get a quote on WhatsApp</span>
            </a>
            {post.relatedLinks.map((lnk) => (
              <Link key={lnk.href} href={lnk.href} className="rounded-full px-5 py-3 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>
                {lnk.label}
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
