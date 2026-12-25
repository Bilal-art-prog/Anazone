// Site-wide settings (edited in /admin -> stored in the `settings` table).
// Shared by server and client: the root layout loads them from the database and hands them to
// <SiteProvider>, which calls setSite() before any page component renders.

export type SiteSettings = {
  // hero
  heroHeadline: string;        // one line per row
  heroSupport: string;
  heroBackground: string;
  heroForeground: string;      // sky-cutout of the background ("" = soft mask)
  heroFeaturedSlug: string;
  heroFeaturedLocation: string;
  heroFeaturedVideo: string;
  heroFeaturedPoster: string;
  // group / private trip cards
  groupImage: string;
  privateImage: string;
  // contact
  phone: string;               // shown as text
  whatsapp: string;            // international digits for wa.me, e.g. 923149335187
  email: string;
  address: string;
  // social
  instagram: string;
  youtube: string;
  tiktok: string;
  facebook: string;
};

export const SITE_DEFAULTS: SiteSettings = {
  heroHeadline: "Travel\nBeyond the\nExpected.",
  heroSupport: "Discover remarkable places, hidden escapes, and unforgettable experiences crafted for travelers who expect more.",
  heroBackground: "/img/hunza-valley.webp",
  heroForeground: "/img/hunza-valley-foreground.webp",
  heroFeaturedSlug: "hunza-valley",
  heroFeaturedLocation: "Hunza, Gilgit-Baltistan",
  heroFeaturedVideo: "/videos/hero.mp4",
  heroFeaturedPoster: "/videos/poster.webp",
  groupImage: "/img/media/group-sharan.jpg",
  privateImage: "/img/shangrila.jpg",
  phone: "0314-9335187",
  whatsapp: "923149335187",
  email: "anazoneadventures@gmail.com",
  address: "Office No. 6, Al-Mustafa Plaza, Satellite Town, 6th Road, Rawalpindi. Open 24 hours.",
  instagram: "https://www.instagram.com/anazoneadventures",
  youtube: "https://www.youtube.com/@anazoneadventures",
  tiktok: "https://www.tiktok.com/@anazoneadventures",
  facebook: "https://www.facebook.com/anazoneadventures",
};

export const SETTING_KEYS = Object.keys(SITE_DEFAULTS) as (keyof SiteSettings)[];

let current: SiteSettings = SITE_DEFAULTS;
export const setSite = (s: Partial<SiteSettings>) => { current = { ...SITE_DEFAULTS, ...s }; };
export const site = () => current;

// helpers
export const waNumber = () => current.whatsapp.replace(/\D/g, "") || SITE_DEFAULTS.whatsapp;
export const telHref = () => {
  const d = current.phone.replace(/\D/g, "");
  return `tel:${d.startsWith("0") ? "+92" + d.slice(1) : "+" + d}`;
};
