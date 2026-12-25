// All static content for the luxury hero lives here. Swap brand, links, images and copy in this file.
// Live data (featured trip, ratings) is passed in from app/luxury/page.tsx, which reads the database.

export type NavItem = { label: string; href: string };

export const heroConfig = {
  brand: {
    name: "ANAZONE",            // shown next to the mark in the nav (stays static)
    // NAVBAR LOGO: round emblem that spins clockwise. Square transparent PNG/SVG works best.
    // logo-emblem.png = the mountains/sun/balloon from public/logo.png inside a ring. "" = simple drawn icon.
    logo: "/logo-emblem-sm.png",
    logoSpinSeconds: 12,        // one full turn; 0 = no spin
    watermark: "ANAZONE",       // huge frosted text behind the mountains
    homeHref: "/",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Destinations", href: "/destinations" },
    { label: "Packages", href: "/trips" },
    { label: "Offers", href: "/offers" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
  bookCta: { label: "Book Now", href: "/#contact" },
  headline: ["Travel", "Beyond the", "Expected."],
  primaryCta: { label: "Explore Journeys", href: "/#trips" },
  supportCopy: "Discover remarkable places, hidden escapes, and unforgettable experiences crafted for travelers who expect more.",
  images: {
    // Full-bleed background. Wide photo with sky in the top third works best.
    background: "/img/hunza-valley.webp",
    // FOREGROUND CUTOUT: the same photo with the sky made transparent (PNG or WebP with alpha, SAME size/framing
    // as `background`). It sits in front of the ANAZONE text so the peaks hide it. Generated from hunza-valley.jpg.
    // Set to "" to fall back to a soft gradient mask (ridgeStart/ridgeEnd below).
    foreground: "/img/hunza-valley-foreground.webp",
    ridgeStart: 30,
    ridgeEnd: 46,
    // FEATURED CARD VIDEO: portrait .mp4 (H.264, muted, ~1-3 MB). Poster shows instantly before playback.
    featuredVideo: "/videos/hero.mp4",
    featuredPoster: "/videos/poster.webp",
    // Used when featuredVideo is "" (falls back to the trip's own image if this is empty too).
    featured: "/img/hiker-glacier.jpg",
    featuredPosition: "50% 50%",
  },
  // Scroll reveal: the hero stays pinned for --lx-pin of extra scroll while ANAZONE rises (set in luxury-hero.css,
  // with --lx-rise-factor = start offset). revealScroll is only a fallback if the pin is disabled.
  revealScroll: 0.5,
  // Featured trip: slug from the trips table. Falls back to the first published trip.
  featuredSlug: "hunza-valley",
  featuredLocation: "Hunza, Gilgit-Baltistan",
  trustCopy: (count: number) => `Rated by ${count} ${count === 1 ? "guest" : "guests"} who travelled with us across northern Pakistan.`,
};

// ---- live data shapes (all optional: the hero hides anything that is missing) ----
export type FeaturedTrip = {
  name: string;
  days: number;
  href: string;
  image: string;
  video?: string;
  poster?: string;
  location: string;
  rating: number | null; // average of approved reviews for this trip
};

export type TrustMetrics = {
  average: number;   // 1-5
  count: number;     // number of approved reviews
  names: string[];   // reviewer names, used for initials avatars
};
