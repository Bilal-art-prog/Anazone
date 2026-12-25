import type { Metadata, Viewport } from "next";
import "./fonts.css";
import "./globals.css";
import SiteProvider from "@/components/SiteProvider";
import { getSettings } from "@/lib/db";
import { setSite } from "@/lib/site";
import { BRAND_NAME, OG_IMAGE, SITE_URL, TARGET_KEYWORDS, travelAgencySchema } from "@/lib/seo";

export const revalidate = 60;

const siteTitle = "Northern Pakistan Tours Rawalpindi | Anazone Adventures";
const siteDescription = "Group, school & private Northern Pakistan tour packages from Rawalpindi to Hunza, Skardu, Swat, Neelum, Naran & Kumrat. Quote on WhatsApp.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#141915",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteTitle,
  description: siteDescription,
  keywords: TARGET_KEYWORDS,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/icons/icon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/icon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: BRAND_NAME,
    title: siteTitle,
    description: siteDescription,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Anazone Adventures Northern Pakistan Tours" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [OG_IMAGE],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // admin-edited settings (contact, social, hero...) for this request: server components read them via site()
  const settings = await getSettings();
  setSite(settings);
  const orgLd = travelAgencySchema(settings);
  return (
    <html lang="en" data-theme="day">
      <head>
        <link rel="preload" as="image" href={settings.heroFeaturedPoster || "/videos/poster.webp"} fetchPriority="high" />
        <link rel="preload" as="image" href="/img/hunza-valley-m.webp" media="(max-width: 767px)" fetchPriority="high" />
        <link rel="preload" as="image" href={settings.heroBackground || "/img/hunza-valley.webp"} media="(min-width: 768px)" fetchPriority="high" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body><SiteProvider settings={settings}>{children}</SiteProvider></body>
    </html>
  );
}
