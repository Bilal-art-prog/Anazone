import type { Metadata } from "next";
import "./globals.css";
import SiteProvider from "@/components/SiteProvider";
import { getSettings } from "@/lib/db";
import { setSite } from "@/lib/site";

export const dynamic = "force-dynamic"; // settings come from the database on every request

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://anazoneadventures.com";
const siteTitle = "Anazone Adventures | Northern Pakistan tours";
const siteDescription = "Group, school and private tours to Hunza, Skardu, Swat, Neelum and more. Quote on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: siteTitle,
  description: siteDescription,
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
    url: "/",
    siteName: "Anazone Adventures",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: "/img/hunza-valley.jpg", width: 1680, height: 826, alt: siteTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/img/hunza-valley.jpg"],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // admin-edited settings (contact, social, hero...) for this request: server components read them via site()
  const settings = await getSettings();
  setSite(settings);
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Anazone Adventures",
    url: baseUrl,
    logo: `${baseUrl}/icons/icon-512x512.png`,
    image: `${baseUrl}${settings.heroBackground || "/img/hunza-valley.jpg"}`,
    telephone: settings.phone,
    email: settings.email,
    address: settings.address,
    sameAs: [settings.instagram, settings.youtube, settings.tiktok, settings.facebook].filter(Boolean),
  };
  return (
    <html lang="en" data-theme="day">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body><SiteProvider settings={settings}>{children}</SiteProvider></body>
    </html>
  );
}
