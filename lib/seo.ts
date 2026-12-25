import type { Metadata } from "next";
import { slugify } from "@/lib/data";
import type { SiteSettings } from "@/lib/site";

export const SITE_URL = "https://anazonehub.com";
export const BRAND_NAME = "Anazone Adventures";
export const OG_IMAGE = "/og.jpg";
export const LAST_UPDATED = "2026-12-25";
export const ENTITY_DESCRIPTION =
  "Anazone Adventures is a Rawalpindi-based tour operator offering group tours, school and university educational trips, and private custom journeys to Skardu, Hunza, Neelum Valley, Kumrat, Swat, and Naran.";
export const BRAND_CLARIFICATION =
  "Note: Our brand name is Anazone (Anazone Adventures), not Amazon, and our official domain is anazonehub.com.";

export const absUrl = (path = "/") => new URL(path, SITE_URL).toString();

export const TARGET_KEYWORDS = [
  "Northern Pakistan tour packages",
  "tour operator Rawalpindi",
  "Skardu tour packages",
  "Hunza tour from Islamabad Rawalpindi",
  "Neelum Valley tour",
  "Kumrat Valley tour",
  "Swat Kalam tour",
  "Naran Kaghan tour",
  "Fairy Meadows tour",
  "university school educational trips Pakistan",
  "honeymoon trip northern Pakistan",
  "group tour operator Rawalpindi",
];

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
};

export function pageMetadata({ title, description, path, keywords = [], image = OG_IMAGE, type = "website" }: PageMetaInput): Metadata {
  const canonical = absUrl(path);
  const imgUrl = image.startsWith("http") ? image : absUrl(image);
  return {
    title,
    description,
    keywords: [...keywords, ...TARGET_KEYWORDS.slice(0, 6)],
    alternates: { canonical },
    openGraph: {
      type,
      url: canonical,
      siteName: BRAND_NAME,
      title,
      description,
      images: [{ url: imgUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imgUrl],
    },
  };
}

export type DestinationGuide = {
  slug: string;
  name: string;
  region: string;
  title: string;
  description: string;
  heroImg: string;
  heroAlt: string;
  highlights: string[];
  bestSeason: string;
  travelFrom: string;
  overview: string;
  matchTerms: string[];
};

export const DESTINATIONS: DestinationGuide[] = [
  {
    slug: "hunza",
    name: "Hunza Valley",
    region: "Gilgit-Baltistan",
    title: "Hunza Valley Tour Packages from Rawalpindi | Anazone",
    description: "Explore Hunza Valley tours from Rawalpindi & Islamabad: Attabad Lake, Passu Cones, Altit & Baltit forts, Hussaini bridge & Khunjerab. Quote on WhatsApp.",
    heroImg: "/img/winter/winter-hunza-bridge.jpg",
    heroAlt: "Snow-covered Hunza Valley river bridge and Karakoram peaks in winter",
    highlights: ["Rakaposhi Viewpoint", "Altit & Baltit Forts in Karimabad", "Attabad Lake", "Hussaini Suspension Bridge", "Passu Cones & Khunjerab"],
    bestSeason: "Spring blossoms (April–May), summer (June–August), autumn colours (October), and crisp winter views (November–February).",
    travelFrom: "Rawalpindi / Islamabad and Lahore via Karakoram Highway or Babusar Top (when open).",
    overview: "Hunza Valley pairs dramatic Karakoram peaks with historic forts, turquoise Attabad Lake, and welcoming mountain towns in Karimabad and Passu.",
    matchTerms: ["hunza"],
  },
  {
    slug: "skardu",
    name: "Skardu & Deosai",
    region: "Gilgit-Baltistan",
    title: "Skardu Tour Packages from Rawalpindi | Anazone Adventures",
    description: "Book Skardu & Deosai tour packages from Rawalpindi & Islamabad: Shangrila, Upper Kachura, Shigar Fort, Sarfaranga Cold Desert & Sheosar Lake.",
    heroImg: "/img/winter/winter-skardu-valley.jpg",
    heroAlt: "Winter snow blanket across Skardu Valley river and mountain village",
    highlights: ["Shangrila & Upper Kachura Lakes", "Shigar Valley, Fort & Cold Desert", "Manthoka Waterfall", "Deosai Plains & Sheosar Lake", "Basho Valley"],
    bestSeason: "June to September for Deosai Plains access; spring, autumn, and winter for Skardu and Shigar valleys.",
    travelFrom: "Rawalpindi / Islamabad via Karakoram Highway and Jaglot–Skardu road.",
    overview: "Skardu opens the gateway to alpine lakes, desert dunes beside snow peaks at Sarfaranga, historic Shigar Fort, and the high-altitude Deosai plateau.",
    matchTerms: ["skardu", "deosai", "astore"],
  },
  {
    slug: "neelum",
    name: "Neelum Valley, Kashmir",
    region: "Azad Kashmir",
    title: "Neelum Valley & Arang Kel Tour Packages | Anazone Adventures",
    description: "Plan a Neelum Valley tour from Rawalpindi, Islamabad & Lahore: Dhani & Kutton waterfalls, Sharda, Kel, Arang Kel, Ratti Gali & Taobat. Quote on WhatsApp.",
    heroImg: "/img/winter/winter-neelum-village.jpg",
    heroAlt: "Snow-topped wooden houses and pine slopes in Neelum Valley, Azad Kashmir",
    highlights: ["Dhani & Kutton Waterfalls", "Keran & LOC Viewpoint", "Sharda & Kel", "Arang Kel Meadow", "Taobat & Ratti Gali Lake"],
    bestSeason: "April to October for upper valleys and alpine lakes; December to February for winter snowfall around Keran and Kel.",
    travelFrom: "Rawalpindi / Islamabad, Lahore, and Faisalabad via Muzaffarabad.",
    overview: "Neelum Valley follows emerald river bends through pine-covered ridges to the hilltop village of Arang Kel and peaceful upper settlements at Taobat.",
    matchTerms: ["neelum", "kashmir", "arang", "taobat"],
  },
  {
    slug: "swat-and-kalam",
    name: "Swat & Kalam",
    region: "Khyber Pakhtunkhwa",
    title: "Swat & Kalam Winter & Summer Tours | Anazone Adventures",
    description: "3-day Swat & Kalam tour packages from Rawalpindi & Lahore covering Malam Jabba ski resort, Kalam Bazar, Ushu Forest & Mahodand Lake. Quote on WhatsApp.",
    heroImg: "/img/winter/winter-kumrat-pines.jpg",
    heroAlt: "Snow-covered pine forest and mountain river valley in Swat and Kalam",
    highlights: ["Malam Jabba", "Kalam Bazar & River", "Ushu Forest", "Mahodand Lake", "Coaster & jeep excursions"],
    bestSeason: "Year-round destination: snow and skiing at Malam Jabba in winter (Dec–Feb) and lush green valleys in spring through autumn.",
    travelFrom: "Rawalpindi / Islamabad and Lahore via the Swat Motorway.",
    overview: "Swat and Kalam offer accessible mountain scenery just hours via the Swat Motorway—ideal for weekend escapes, families, and university groups.",
    matchTerms: ["swat", "kalam"],
  },
  {
    slug: "naran-and-kaghan",
    name: "Naran & Kaghan",
    region: "Khyber Pakhtunkhwa",
    title: "Naran & Kaghan Valley Tour Packages | Anazone Adventures",
    description: "Explore Naran & Kaghan tours from Rawalpindi & Islamabad: Lake Saif ul Malook, Lulusar Lake, Babusar Top & Kunhar River. Private & group quotes.",
    heroImg: "/img/winter/winter-naran-pine-river.jpg",
    heroAlt: "Snowy pine trees along a mountain river in northern Pakistan winter",
    highlights: ["Lake Saif ul Malook", "Lulusar Lake", "Babusar Top", "Batakundi & Kunhar River", "Gateway to Fairy Meadows & Hunza"],
    bestSeason: "May to October (Babusar Top typically opens in late May or June until October).",
    travelFrom: "Rawalpindi / Islamabad and Lahore via Hazara Motorway.",
    overview: "Naran and Kaghan form northern Pakistan's classic alpine corridor, linking pine riverbanks to glacial lakes and high passes.",
    matchTerms: ["naran", "kaghan", "lulusar", "babusar"],
  },
  {
    slug: "kumrat",
    name: "Kumrat Valley",
    region: "Khyber Pakhtunkhwa",
    title: "Kumrat Valley, Jahaz Banda & Katora Lake Tours | Anazone",
    description: "Book a 4-day Kumrat Valley tour from Rawalpindi & Islamabad featuring Panjkora River, Kala Chashma, Jahaz Banda meadows & Katora Lake.",
    heroImg: "/img/winter/winter-neelum-cabins.jpg",
    heroAlt: "Snow-covered timber cabins beside pine forest and alpine valley in winter",
    highlights: ["Panjkora River & Cedar Forest", "Kala Chashma", "Jahaz Banda Meadows", "Katora Lake Trek", "Bonfire & Camping Nights"],
    bestSeason: "May to September for Jahaz Banda and Katora Lake treks; late spring and early autumn for clear trails.",
    travelFrom: "Rawalpindi / Islamabad via Chakdara and Upper Dir (Thal).",
    overview: "Kumrat Valley rewards travellers with towering deodar forests, icy turquoise riverbanks, and alpine trekking up to Jahaz Banda and Katora Lake.",
    matchTerms: ["kumrat"],
  },
  {
    slug: "fairy-meadows",
    name: "Fairy Meadows",
    region: "Gilgit-Baltistan",
    title: "Fairy Meadows & Nanga Parbat Tour Packages | Anazone",
    description: "5-day Fairy Meadows & Naran tour from Rawalpindi, Islamabad & Lahore: Raikot Bridge jeep track, Tato trek, Nanga Parbat base & Beyal Camp.",
    heroImg: "/img/lulusar.jpg",
    heroAlt: "Alpine lake surrounded by steep mountain slopes along the Naran and Gilgit route",
    highlights: ["Raikot Bridge Jeep Track", "Trek from Tato to Fairy Meadows", "Nanga Parbat Viewpoint", "Beyal Camp", "Lulusar Lake & Babusar Top"],
    bestSeason: "May to September when the Raikot–Tato trail and meadow camps are accessible.",
    travelFrom: "Rawalpindi / Islamabad, Lahore & Faisalabad via Naran or Karakoram Highway.",
    overview: "Perched directly beneath the towering Rakhiot face of Nanga Parbat, Fairy Meadows combines an exhilarating jeep track with an unforgettable alpine hike.",
    matchTerms: ["fairy"],
  },
];

export function destinationBySlug(slug: string): DestinationGuide | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}

export function destinationSlugForPlace(placeName: string): string {
  const s = slugify(placeName);
  return DESTINATIONS.find((d) => d.slug === s || d.matchTerms.some((t) => s.includes(t)))?.slug ?? s;
}

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  img: string;
  imgAlt: string;
  excerpt: string;
  sections: { heading: string; paragraphs: string[] }[];
  relatedLinks: { label: string; href: string }[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "skardu-hunza-itinerary-day-by-day",
    title: "Skardu + Hunza 8-Day Itinerary, Day by Day",
    metaTitle: "Skardu & Hunza 8-Day Itinerary Day by Day | Anazone",
    metaDescription: "Day-by-day 8-day, 7-night Skardu & Hunza tour itinerary from Islamabad/Rawalpindi: Shangrila, Upper Kachura, Shigar, Deosai, Karimabad & Attabad Lake.",
    category: "Itinerary Guide",
    readTime: "6 min read",
    date: "2026-12-25",
    author: "Anazone Adventures Editorial Team · Rawalpindi",
    img: "/img/winter/winter-hunza-bridge.jpg",
    imgAlt: "Snow-covered valley river bridge and mountains on the Skardu and Hunza grand tour",
    excerpt: "Verifiable 8-day, 7-night route plan covering Skardu, Shigar, Deosai Plains, Karimabad, Attabad Lake, and Passu Cones.",
    sections: [
      {
        heading: "Day 1: Night Departure from Islamabad / Rawalpindi toward Gilgit-Baltistan",
        paragraphs: [
          "Groups depart from Islamabad/Rawalpindi in the evening via the Karakoram Highway (KKH) or Hazara Motorway and Babusar Top corridor when open (typically late May to October). The total road distance to Skardu is roughly 610–650 km depending on route.",
          "Comfort stops are scheduled along the river route before entering Diamer and the Jaglot–Skardu highway.",
        ],
      },
      {
        heading: "Day 2: Arrival in Skardu — Shangrila & Upper Kachura Lakes",
        paragraphs: [
          "After arriving in Skardu Valley, guests check in and visit Lower Kachura Lake (Shangrila) and Upper Kachura Lake. Gentle afternoon walks around the pine-lined lakes let everyone settle in after the mountain drive.",
        ],
      },
      {
        heading: "Day 3: Shigar Valley, Shigar Fort, Sarfaranga Cold Desert & Manthoka Waterfall",
        paragraphs: [
          "Day 3 explores Shigar Valley along the Indus and Shigar rivers, visiting historic Shigar Fort, the high-altitude sand dunes of Sarfaranga Cold Desert, and Manthoka Waterfall in Kharmang.",
        ],
      },
      {
        heading: "Day 4: Deosai Plains, Sadpara Lake & Sheosar Lake (Summer) or Skardu Surroundings",
        paragraphs: [
          "From June through September, 4x4 jeeps climb past Sadpara Lake onto Deosai National Park (over 4,000 m elevation) to reach Sheosar Lake and Kala Pani. In winter or when snow closes Deosai, the day covers Basho Valley or Katpana viewpoints.",
        ],
      },
      {
        heading: "Day 5: Skardu to Hunza Valley — Rakaposhi Viewpoint & Karimabad",
        paragraphs: [
          "The tour returns along the Skardu road to the Karakoram Highway and heads north to Nagar and Karimabad in Hunza (approximately 5–6 hours of mountain driving), stopping at the Rakaposhi Viewpoint on the way.",
        ],
      },
      {
        heading: "Day 6: Altit Fort, Baltit Fort, Attabad Lake & Hussaini Suspension Bridge",
        paragraphs: [
          "Spend the day exploring Hunza's heritage at Altit and Baltit forts in Karimabad, then continue to turquoise Attabad Lake and the famous Hussaini Suspension Bridge in Gojal.",
        ],
      },
      {
        heading: "Day 7–8: Passu Cones, Departure & Return to Rawalpindi / Islamabad",
        paragraphs: [
          "Catch morning views of the Passu Cathedral Cones and glacier before beginning the return drive down the Karakoram Highway, reaching Islamabad and Rawalpindi on Day 8.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Hunza & Skardu 8-Day Grand Tour Package", href: "/trips/skardu-and-hunza" },
      { label: "Book or Ask on WhatsApp", href: "/contact" },
    ],
  },
  {
    slug: "northern-pakistan-winter-and-summer-travel-guide",
    title: "Best Time to Visit Northern Pakistan, Month by Month",
    metaTitle: "Best Time to Visit Northern Pakistan Month by Month",
    metaDescription: "Month-by-month seasonal guide to Hunza, Skardu, Swat, Kalam, Neelum, Naran & Kumrat: snow months, spring blossoms, Babusar & Deosai openings.",
    category: "Travel Guide",
    readTime: "5 min read",
    date: "2026-12-25",
    author: "Anazone Adventures Editorial Team · Rawalpindi",
    img: "/img/winter/winter-hunza-passu.jpg",
    imgAlt: "Snow-covered Karakoram peaks and frozen valley floor near Passu in winter",
    excerpt: "Month-by-month road access, snowfall windows, blossom seasons, and how to pick the right northern valley for your dates.",
    sections: [
      {
        heading: "December to February (Winter Snow Season)",
        paragraphs: [
          "December through February brings deep snow across northern mountains. Highway-accessible routes—especially Swat and Malam Jabba (chairlift & skiing), lower Neelum Valley (Keran/Sharda weather permitting), and main Karakoram Highway towns in Hunza—remain top winter destinations.",
          "High passes including Babusar Top, Deosai Plains, Lake Saif ul Malook, Ratti Gali Lake, and Katora Lake are closed under snow during winter. Anazone Adventures confirms open routes before finalizing any winter quote.",
        ],
      },
      {
        heading: "March to May (Spring Blossoms & Valley Reopening)",
        paragraphs: [
          "Late March through April covers Hunza and Skardu in apricot, almond, and cherry blossoms. Lower Neelum waterfalls swell with spring snowmelt, and by late May, Naran, Kaghan, Kumrat, and Fairy Meadows begin reopening as snow clears.",
        ],
      },
      {
        heading: "June to August (Peak Summer & High Passes Open)",
        paragraphs: [
          "June, July, and August offer the widest road access across northern Pakistan: Babusar Top, Lulusar Lake, Deosai Plains, Ratti Gali Lake, Jahaz Banda, Katora Lake, and Fairy Meadows are all accessible. Weekly group departures from Rawalpindi, Islamabad, Lahore, and Faisalabad run at peak frequency.",
        ],
      },
      {
        heading: "September to November (Golden Autumn & Crisp Skies)",
        paragraphs: [
          "September brings clear post-monsoon trails across Kumrat and Kashmir, while October paints Hunza and Skardu in golden poplar and apricot leaves. By November, early snowfall begins closing high passes again while main valleys turn quiet.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Explore Hunza & Naran 5-Day Tour", href: "/trips/hunza-valley" },
      { label: "Browse All Northern Pakistan Trips", href: "/trips" },
    ],
  },
  {
    slug: "planning-university-college-trips-from-rawalpindi",
    title: "Planning a University or School Trip to Northern Pakistan: Checklist",
    metaTitle: "University & School Trip Checklist Pakistan | Anazone",
    metaDescription: "Step-by-step checklist for supervised school, college & university trips from Rawalpindi & Islamabad to Swat, Neelum, Kumrat, Hunza & Skardu.",
    category: "Group Planning",
    readTime: "5 min read",
    date: "2026-12-25",
    author: "Anazone Adventures Editorial Team · Rawalpindi",
    img: "/img/media/group-sharan.jpg",
    imgAlt: "Group of travellers on an Anazone Adventures northern Pakistan trip",
    excerpt: "Actionable checklist covering trip length, coaster capacities, hotel rooming, supervision, and group-discount quotes from Rawalpindi.",
    sections: [
      {
        heading: "1. Match Trip Duration to Your Academic Break",
        paragraphs: [
          "Weekend breaks (3 days / 2 nights) pair best with Swat + Kalam via the Swat Motorway. Mid-week breaks (4 days / 3 nights) work well for Neelum Valley (Keran, Sharda, Arang Kel, Taobat) or Kumrat Valley. Semester breaks (5–8 days) allow Hunza, Fairy Meadows, or Skardu.",
        ],
      },
      {
        heading: "2. Lock Headcount for Coaster & Room Allocation",
        paragraphs: [
          "Executive coasters typically seat 22–28 passengers comfortably; larger university batches use multiple coasters or full coaches. Confirming approximate headcount early secures adjacent hotel rooms, separate male/female wing arrangements where requested, and maximum group-quote discounts.",
        ],
      },
      {
        heading: "3. Verify Inclusions Before Collecting Student Fees",
        paragraphs: [
          "Every Anazone Adventures educational quote lists transport, hotel nights, meals as agreed, tour guide/coordinators, bonfire/BBQ nights (weather permitting), and whether local 4x4 jeeps are included—so student organizers have zero unexpected costs.",
        ],
      },
      {
        heading: "4. Emergency Contacts, CNICs & Weather Buffer",
        paragraphs: [
          "Require every participant to carry original CNIC or student/B-Form ID for northern checkpoints, confirm warm layers for night temperatures, and coordinate directly with our 24-hour Rawalpindi desk (0314-9335187).",
        ],
      },
    ],
    relatedLinks: [
      { label: "Request a School / University Group Quote", href: "/schools-colleges-universities" },
      { label: "View Group Booking Policies", href: "/policies" },
    ],
  },
  {
    slug: "skardu-vs-hunza-which-northern-pakistan-tour-to-choose",
    title: "Hunza vs Skardu vs Swat: How to Choose Your Northern Pakistan Tour",
    metaTitle: "Hunza vs Skardu vs Swat: How to Choose | Anazone",
    metaDescription: "Compare Hunza (5D), Skardu (6D) & Swat Kalam (3D) tours from Rawalpindi: drive times, difficulty, scenery, winter access & who each valley suits.",
    category: "Comparisons",
    readTime: "5 min read",
    date: "2026-12-25",
    author: "Anazone Adventures Editorial Team · Rawalpindi",
    img: "/img/winter/winter-skardu-valley.jpg",
    imgAlt: "Snowy valley river and mountains in Skardu, Gilgit-Baltistan",
    excerpt: "Side-by-side comparison of Hunza, Skardu, and Swat & Kalam on drive hours, duration, scenery, and group fit.",
    sections: [
      {
        heading: "Pick Swat & Kalam (3 Days) for Quick Access & Families",
        paragraphs: [
          "Swat and Kalam are the fastest mountain escape from Rawalpindi and Islamabad via the Swat Motorway. With 3-day itineraries covering Malam Jabba, Kalam, Ushu Forest, and Mahodand Lake, Swat suits weekend trips, young families, and winter snow seekers.",
        ],
      },
      {
        heading: "Pick Hunza (5 Days) for Historic Forts & Compact Karakoram Peaks",
        paragraphs: [
          "Hunza offers dramatic 7,000 m+ peaks alongside paved Karakoram Highway access. In 5 days, travellers experience Rakaposhi Viewpoint, Altit and Baltit forts in Karimabad, Attabad Lake, Hussaini Suspension Bridge, and Passu Cones without long off-road detours.",
        ],
      },
      {
        heading: "Pick Skardu (6 Days) or Combined 8-Day Grand Tour for Wide Landscapes",
        paragraphs: [
          "Skardu spreads across wide valleys—Shangrila, Upper Kachura, Shigar Fort, Sarfaranga Cold Desert, Manthoka Waterfall, and Deosai Plains in summer. If you have 8 days, our combined Hunza & Skardu Grand Tour covers both valleys in one route.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Hunza & Skardu 8-Day Grand Tour", href: "/trips/skardu-and-hunza" },
      { label: "Explore Couples & Private Trips", href: "/couples-private-trips" },
    ],
  },
];

export function blogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function buildItineraryOutline(days: number, highlights: string[], blurb: string): { day: string; title: string; summary: string }[] {
  const stops = highlights.length ? highlights : blurb.replace(/\.$/, "").split(/,\s*|\s+and\s+/).filter(Boolean);
  if (days <= 1) {
    return [{ day: "Day 1", title: stops.join(" & ") || "Full-day sightseeing", summary: blurb }];
  }
  const outline: { day: string; title: string; summary: string }[] = [
    {
      day: "Day 1",
      title: "Departure & Scenic Drive North",
      summary: "Night or morning departure from your pickup city with comfort stops on the way toward the valley.",
    },
  ];
  const middleDays = Math.max(1, days - 2);
  for (let i = 0; i < middleDays; i++) {
    const start = Math.floor((i * stops.length) / middleDays);
    const end = Math.max(start + 1, Math.floor(((i + 1) * stops.length) / middleDays));
    const dayStops = stops.slice(start, end);
    outline.push({
      day: `Day ${i + 2}`,
      title: dayStops.join(", ") || "Valley Sightseeing & Exploration",
      summary: dayStops.length
        ? `Guided sightseeing covering ${dayStops.join(", ")} with hotel stay and meals as per package.`
        : "Guided sightseeing around the valley with hotel stay and meals as per package.",
    });
  }
  outline.push({
    day: `Day ${days}`,
    title: "Return Journey Home",
    summary: "Morning breakfast, last scenic stops along the route, and drop-off back at your pickup city.",
  });
  return outline;
}

export function bestSeasonForTrip(name: string, location: string): string {
  const txt = `${name} ${location}`.toLowerCase();
  if (/deosai|fairy|astore|minimarg|babusar|ratti|kumrat|katora/.test(txt)) {
    return "May to October (high-altitude passes, meadows, and alpine lakes are open; message us for current road status).";
  }
  if (/swat|kalam|malam/.test(txt)) {
    return "Year-round: snowy winter escapes in December–February and pleasant green valleys from March to November.";
  }
  return "Spring to autumn (March–November) for all valleys; winter departures run on open highway routes—ask us for your dates.";
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absUrl(item.path),
    })),
  };
}

export function travelAgencySchema(s: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness", "Organization"],
    name: BRAND_NAME,
    alternateName: "Anazone",
    founder: { "@type": "Person", name: "Anas" },
    description: `${ENTITY_DESCRIPTION} ${BRAND_CLARIFICATION}`,
    url: SITE_URL,
    logo: absUrl("/icons/icon-512x512.png"),
    image: absUrl(OG_IMAGE),
    telephone: "+92 314 9335187",
    email: s.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Office No. 6, Al-Mustafa Plaza, Satellite Town, 6th Road",
      addressLocality: "Rawalpindi",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    areaServed: ["Hunza", "Skardu", "Neelum Valley", "Swat", "Kalam", "Naran", "Kaghan", "Kumrat", "Fairy Meadows"],
    // TODO: Add verified Google Business Profile URL to sameAs once GBP listing is live.
    sameAs: ["https://anazone-sand.vercel.app/", s.instagram, s.youtube, s.tiktok, s.facebook].filter(Boolean),
  };
}
