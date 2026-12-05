// Tour packages (applied to the database once by lib/db.ts; after that, edit them in /admin).
// `slug` of an existing trip updates that trip in place (keeps its links); a new slug adds a trip.
// price: PKR per person, or null for "Price on request".

export type PackageSeed = {
  slug: string;
  name: string;
  location: string;
  days: number;
  nights: number;
  blurb: string;
  highlights: string[];
  departs: string;
  from: string;
  price: number | null;
  img?: string;   // omit to keep the trip's current photo
  g?: string;
};

export const PACKAGES_VERSION = "packages-v1";

export const packageSeeds: PackageSeed[] = [
  {
    slug: "kashmir-neelum",
    name: "Neelum Valley, Taobat & Arang Kel 4-Day Tour",
    location: "Neelum Valley", days: 4, nights: 3,
    blurb: "Four days in upper Neelum Valley: the Dhani and Kutton waterfalls, a stop at the LOC, a jeep day out to Jamgarh Waterfall, then Taobat, Halmat, Kel and Arang Kel.",
    highlights: ["Dhani & Kutton waterfalls", "LOC", "Jamgarh Waterfall", "Taobat & Halmat", "Kel & Arang Kel"],
    departs: "Every Wednesday night", from: "Lahore, Faisalabad or Islamabad", price: 21999,
    img: "/img/winter/winter-neelum-village.jpg",
  },
  {
    slug: "hunza-valley",
    name: "Hunza & Naran 5-Day Tour",
    location: "Hunza", days: 5, nights: 4,
    blurb: "Five days to Hunza by way of Babusar Top: the Rakaposhi viewpoint, Altit and Baltit forts in Karimabad, Attabad Lake, the Hussaini bridge and the Passu Cones.",
    highlights: ["Babusar Top & Lulusar Lake", "Rakaposhi viewpoint", "Altit & Baltit forts, Karimabad", "Attabad Lake & Hussaini bridge", "Passu Glacier & Cones"],
    departs: "Every Tuesday & Friday night", from: "Lahore or Islamabad", price: 26999,
    img: "/img/winter/winter-hunza-passu.jpg",
  },
  {
    slug: "skardu-and-hunza",
    name: "Hunza & Skardu 8-Day Grand Tour",
    location: "Hunza & Skardu", days: 8, nights: 7,
    blurb: "Gilgit-Baltistan's two great valleys in eight days: Shangrila and Upper Kachura, the Sarfaranga cold desert, Deosai and Sheosar Lake in Skardu, then Karimabad's forts and Attabad Lake in Hunza.",
    highlights: ["Shangrila & Upper Kachura lakes", "Sarfaranga Cold Desert & Manthoka", "Deosai, Sadpara & Sheosar lakes", "Altit & Baltit forts, Karimabad", "Attabad Lake, Hussaini bridge"],
    departs: "Every Monday & Friday night", from: "Islamabad", price: 38999,
    img: "/img/winter/winter-hunza-bridge.jpg",
  },
  {
    slug: "neelum-ratti-gali-arang-kel",
    name: "Neelum Valley, Ratti Gali Lake & Arang Kel 4-Day Tour",
    location: "Neelum Valley", days: 4, nights: 3,
    blurb: "Four days in Neelum Valley: the Dhani and Kundal Shahi waterfalls, a stop at the LOC, Sharda, about three hours at Arang Kel and the alpine lake at Ratti Gali.",
    highlights: ["Dhani & Kundal Shahi waterfalls", "LOC", "Arang Kel (3 hours there)", "Ratti Gali Lake", "Sharda"],
    departs: "Every Wednesday night", from: "Lahore, Faisalabad or Islamabad", price: 21999,
    img: "/img/winter/winter-neelum-cabins.jpg", g: "linear-gradient(160deg,#8FD0C9,#1E5B66)",
  },
  {
    slug: "fairy-meadows-naran",
    name: "Fairy Meadows & Naran 5-Day Tour",
    location: "Fairy Meadows", days: 5, nights: 4,
    blurb: "Five days to Fairy Meadows beneath Nanga Parbat: Lulusar Lake and Babusar Top, the Raikot Bridge jeep safari to Tato, the trek up to Fairy Meadows, Beyal Camp and Naran valley.",
    highlights: ["Lulusar Lake & Babusar Top", "Raikot Bridge jeep safari to Tato", "Trek to Fairy Meadows", "Beyal Camp", "Naran valley"],
    departs: "Every Tuesday & Friday night", from: "Lahore, Faisalabad or Islamabad", price: 26999,
    img: "/img/winter/winter-naran-pine-river.jpg", g: "linear-gradient(160deg,#9FC59A,#2F5B3E)",
  },
  {
    slug: "skardu-valley",
    name: "Skardu Valley 6-Day Tour",
    location: "Skardu", days: 6, nights: 5,
    blurb: "Six days in Skardu: Shangrila and Upper Kachura lakes, Shigar valley with its fort and cold desert, Manthoka Waterfall, Basho valley, and a Nanga Parbat viewpoint on the way.",
    highlights: ["Nanga Parbat viewpoint & Mountain", "Shangrila & Upper Kachura lakes", "Shigar valley, fort & cold desert", "Manthoka Waterfall", "Basho valley & Sultanabad meadows"],
    departs: "Every Monday & Friday night", from: "Lahore, Faisalabad or Islamabad", price: 31999,
    img: "/img/winter/winter-skardu-valley.jpg",
  },
  {
    slug: "astore-rama-deosai-minimarg",
    name: "Astore, Rama Meadows, Deosai & Minimarg 6-Day Tour",
    location: "Astore", days: 6, nights: 5,
    blurb: "Six days to Astore: a night at Rama Meadows beside Rama Lake, Chilim valley and the Burzil Pass to Minimarg and Domel, then across Deosai to Sheosar Lake.",
    highlights: ["Lulusar Lake & Babusar Top", "Rama Meadows & Rama Lake", "Chilim valley & Burzil Pass", "Minimarg, Domel & Rainbow Lake", "Sheosar Lake, Deosai"],
    departs: "Every Friday night from Lahore", from: "Lahore, Faisalabad or Islamabad", price: null,
    img: "/img/winter/winter-hunza-passu.jpg", g: "linear-gradient(160deg,#E7B48A,#7A3C2B)",
  },
  {
    slug: "complete-neelum-valley",
    name: "Complete Neelum Valley 5-Day Tour: Ratti Gali, Taobat & Arang Kel",
    location: "Neelum Valley", days: 5, nights: 4,
    blurb: "The whole of Neelum Valley in five days: the Dhani and Kutton waterfalls, the LOC, Sharda, Ratti Gali Lake, Arang Kel and a night at Taobat.",
    highlights: ["Dhani & Kutton waterfalls, LOC", "Ratti Gali Lake", "Sharda", "Arang Kel", "Taobat"],
    departs: "Every Friday night", from: "Lahore or Islamabad", price: 27999,
    img: "/img/winter/winter-neelum-village.jpg", g: "linear-gradient(160deg,#8FD0C9,#1E5B66)",
  },
];

// Trips that keep their content but get a location label (shown after the packages above).
export const locationOnly: Record<string, string> = { "kumrat-valley": "Kumrat Valley", "swat-and-kalam": "Swat & Kalam" };

export const fmtPrice = (p: number | null | undefined) => (p ? `PKR ${p.toLocaleString("en-US")}` : null);
