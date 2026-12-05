import { waNumber } from "@/lib/site";
export const WA = "https://wa.me/923149335187";
export const PHONE = "0314-9335187";
export const EMAIL = "anazoneadventures@gmail.com";

// Seed content: copied into the database on first run (see lib/db.ts). Edit live content in /admin.
type SeedTrip = { days: number; name: string; blurb: string; g: string; img?: string };
type SeedPlace = { name: string; sub: string; g: string; img?: string };
export const bg = (g: string, img?: string) => (img ? `linear-gradient(to top,rgba(0,0,0,.55),rgba(0,0,0,.05) 60%),url(${img}) center/cover` : g);

export const seedTrips: SeedTrip[] = [
  { days: 8, name: "Skardu + Hunza", img: "/img/winter/winter-hunza-bridge.jpg", blurb: "Deosai, Shigar, Attabad and Khunjerab.", g: "linear-gradient(160deg,#7FA6BF,#1E3550)" },
  { days: 6, name: "Skardu Valley", img: "/img/winter/winter-skardu-valley.jpg", blurb: "Kachura lakes, Shangrila, Shigar Fort.", g: "linear-gradient(160deg,#E7B48A,#7A3C2B)" },
  { days: 5, name: "Hunza Valley", img: "/img/winter/winter-hunza-passu.jpg", blurb: "Altit, Baltit, Passu Cones and Naltar.", g: "linear-gradient(160deg,#9FC59A,#2F5B3E)" },
  { days: 4, name: "Kashmir, Neelum", img: "/img/winter/winter-neelum-village.jpg", blurb: "Sharda, Kel, Arang Kel and Taobat.", g: "linear-gradient(160deg,#8FD0C9,#1E5B66)" },
  { days: 4, name: "Kumrat Valley", img: "/img/winter/winter-kumrat-pines.jpg", blurb: "Jahaz Banda, Katora Lake, Panjkora river.", g: "linear-gradient(160deg,#B7D3A0,#3C6B3F)" },
  { days: 3, name: "Swat + Kalam", img: "/img/winter/winter-naran-pine-river.jpg", blurb: "Malam Jabba, Ushu Forest, Mahodand Lake.", g: "linear-gradient(160deg,#C9B6E2,#4A3A72)" },
];

export const seedPlaces: SeedPlace[] = [
  { name: "Hunza", sub: "Attabad, Passu, Khunjerab", img: "/img/winter/winter-hunza-bridge.jpg", g: "linear-gradient(160deg,#7FA6BF,#1E3550)" },
  { name: "Skardu", sub: "Deosai, Shigar, Shangrila", img: "/img/winter/winter-skardu-valley.jpg", g: "linear-gradient(160deg,#E7B48A,#7A3C2B)" },
  { name: "Swat + Kalam", sub: "Mahodand, Ushu", img: "/img/winter/winter-kumrat-pines.jpg", g: "linear-gradient(160deg,#9FC59A,#2F5B3E)" },
  { name: "Neelum", sub: "Arang Kel, Taobat", img: "/img/winter/winter-neelum-village.jpg", g: "linear-gradient(160deg,#8FD0C9,#1E5B66)" },
  { name: "Naran + Kaghan", sub: "Saif ul Malook, Babusar", img: "/img/winter/winter-naran-pine-river.jpg", g: "linear-gradient(160deg,#C9B6E2,#4A3A72)" },
  { name: "Kumrat", sub: "Jahaz Banda, Katora", img: "/img/winter/winter-neelum-cabins.jpg", g: "linear-gradient(160deg,#B7D3A0,#3C6B3F)" },
];

export const steps = [
  ["01", "Choose a trip", "Browse our signature trips or tell us the places you want to see."],
  ["02", "Message us on WhatsApp", "Share your group size, dates and budget. We reply the same day."],
  ["03", "Get your quote", "We price it for your group, with hotels and departure dates."],
  ["04", "Confirm and pack", "Lock your seats, get the itinerary and meet us at the pickup point."],
];

export const seedGallery: { img: string; cap: string; area: string; tall?: boolean }[] = [
  { img: "/img/winter/winter-skardu-valley.jpg", cap: "Deosai Plains", area: "Skardu" },
  { img: "/img/winter/winter-kumrat-pines.jpg", cap: "Ushu Forest", area: "Swat + Kalam" },
  { img: "/img/winter/winter-naran-pine-river.jpg", cap: "Lulusar Lake", area: "Naran + Kaghan" },
  { img: "/img/winter/winter-hunza-bridge.jpg", cap: "Shigar Valley", area: "Skardu" },
  { img: "/img/winter/winter-neelum-cabins.jpg", cap: "Kumrat Forest", area: "Kumrat", tall: true },
  { img: "/img/winter/winter-hunza-passu.jpg", cap: "Babusar Top", area: "Naran + Kaghan" },
  { img: "/img/winter/winter-neelum-village.jpg", cap: "Katora Lake", area: "Kumrat" },
  { img: "/img/winter/winter-naran-pine-river.jpg", cap: "Mahodand Lake", area: "Swat + Kalam" },
];

export const waLink = (text: string) => `https://wa.me/${waNumber()}?text=${encodeURIComponent(text)}`; // number from admin settings
export const greet = "Assalam o Alaikum Anazone Adventures! ";

export const seedFaqs: [string, string][] = [
  ["How do I book a trip?", "Tap Get a quote on any trip. WhatsApp opens with your message ready. Tell us your group size and dates and we reply the same day with a quote and the next departure. There is no online payment on this website."],
  ["How much does a trip cost?", "It depends on the route, group size, hotel level and season, so every quote is made for your group. Ask on WhatsApp for a clear price with no hidden extras."],
  ["What is included in a package?", "Every trip includes coaster transport, hotel stay, a tour guide, meals as per package and sightseeing. Your quote lists exactly what is covered for your trip."],
  ["Do you offer discounts for schools, colleges and universities?", "Yes. Educational groups get special group-quote discounts and well-supervised trips. Share your group size and dates on the Schools section button."],
  ["Can I plan a private or couples trip?", "Yes. Honeymoons and private journeys are planned around you, with a separate room and your own schedule. Send us a custom trip request."],
  ["When is the best time to visit northern Pakistan?", "Most routes are best from late spring to early autumn. Some valleys are beautiful in autumn colours too. Tell us your dates and we will say honestly if the road or weather is a problem."],
  ["What if I need to change my dates or group size?", "Message us as early as you can. We will tell you what can be changed and how, before you confirm anything."],
  ["Where do trips start and how do I reach you?", "Our office is at Office No. 6, Al-Mustafa Plaza, Satellite Town, 6th Road, Rawalpindi (open 24 hours). Call or WhatsApp 0314-9335187, or email anazoneadventures@gmail.com."],
];

export const slugify = (s: string) => s.toLowerCase().replace(/\+/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const fmtDate = (d?: string | null) =>
  d ? new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : null;

export const includes = ["Coaster transport", "Hotel stay", "Tour guide", "Meals as per package", "Sightseeing"];

// Region label for a destination (shown in the card's pill).
export function placeRegion(name: string) {
  if (/hunza|skardu|gilgit|deosai|fairy|naltar|khunjerab/i.test(name)) return "Gilgit-Baltistan";
  if (/neelum|kashmir|arang|taobat|sharda/i.test(name)) return "Azad Kashmir";
  if (/swat|kalam|kumrat|naran|kaghan|babusar/i.test(name)) return "Khyber Pakhtunkhwa";
  return "Northern Pakistan";
}

// Best matching trip for a destination: a trip whose name starts with the place's first word
// (shortest name wins, e.g. "Hunza" -> "Hunza Valley"), else one that mentions it.
export function matchTrip<T extends { name: string }>(place: string, trips: T[]): T | undefined {
  const w = place.split(/[\s+,]+/)[0].toLowerCase();
  const starts = trips.filter((t) => t.name.toLowerCase().startsWith(w)).sort((a, b) => a.name.length - b.name.length);
  return starts[0] ?? trips.find((t) => t.name.toLowerCase().includes(w));
}
