import type { Trip } from "@/lib/db";
import { fmtPrice } from "@/lib/packages";
import { absUrl, bestSeasonForTrip, type DestinationGuide } from "@/lib/seo";

export type QaItem = { q: string; a: string; detail?: string };
export type FaqGroup = { category: string; items: QaItem[] };

export const AEO_FAQ_GROUPS: FaqGroup[] = [
  {
    category: "Booking & WhatsApp Inquiry",
    items: [
      {
        q: "How do I book a trip with Anazone Adventures?",
        a: "You can book any Anazone Adventures trip by messaging our team on WhatsApp at 0314-9335187 or submitting the quick quote form on our website. There is no online checkout or payment gateway—our Rawalpindi team replies the same day with dates and pricing.",
      },
      {
        q: "How fast does Anazone reply to trip inquiries?",
        a: "Anazone Adventures replies to WhatsApp messages and website quote requests the same day. Our Rawalpindi office operates 24 hours a day to share seat availability, departure times, hotel options, and custom group pricing.",
      },
      {
        q: "Can I visit the Anazone Adventures office in person?",
        a: "Yes, you can visit our office at Office No. 6, Al-Mustafa Plaza, Satellite Town, 6th Road, Rawalpindi, which is open 24 hours. Calling or messaging 0314-9335187 on WhatsApp beforehand helps our coordinators prepare your route options.",
      },
    ],
  },
  {
    category: "Tour Packages & Routes",
    items: [
      {
        q: "Which northern Pakistan destinations does Anazone Adventures cover?",
        a: "Anazone Adventures runs group and custom tours to Hunza Valley, Skardu, Deosai Plains, Neelum Valley (Kashmir), Swat and Kalam, Naran and Kaghan, Kumrat Valley, Astore, Minimarg, and Fairy Meadows. Routes range from 3-day escapes to 8-day grand tours.",
      },
      {
        q: "Which cities do Anazone group tours depart from?",
        a: "Most Anazone Adventures group departures pick up travellers from Rawalpindi and Islamabad, with scheduled pickups from Lahore and Faisalabad on select routes. Private and university group tours can depart from any pickup point agreed in your quote.",
      },
      {
        q: "How many days are needed for a Skardu and Hunza combined trip?",
        a: "An 8-day, 7-night tour is ideal to cover both Hunza and Skardu comfortably from Islamabad or Rawalpindi. This allows time for Shangrila, Upper Kachura, Shigar, Deosai Plains, Karimabad's Altit and Baltit forts, Attabad Lake, and Passu Cones.",
      },
    ],
  },
  {
    category: "Schools, Colleges & Universities",
    items: [
      {
        q: "Does Anazone offer discounts for university, college, and school groups?",
        a: "Yes, Anazone Adventures provides special group-quote discounts for schools, colleges, and university societies. Final per-student rates depend on total group size, trip duration, room sharing preferences, and seasonal hotel availability.",
      },
      {
        q: "Are school and college trips supervised by tour coordinators?",
        a: "Every educational group tour includes experienced Anazone tour guides and coordinators who manage transport timing, hotel check-ins, meals, and sightseeing stops. Institutions can also request custom rooming rules and bonfire or activity nights.",
      },
      {
        q: "What transport is used for large student and society groups?",
        a: "Educational and corporate groups travel in dedicated executive coasters or buses matched to group size, with local 4x4 jeeps arranged for off-road spots such as Arang Kel, Mahodand Lake, Deosai, or Fairy Meadows.",
      },
    ],
  },
  {
    category: "Couples, Families & Private Trips",
    items: [
      {
        q: "Can I book a private honeymoon or couples trip with Anazone?",
        a: "Yes, Anazone Adventures plans private couples and honeymoon trips with separate hotel rooms, private cars or 4x4 vehicles, and flexible daily schedules. You choose your travel dates and preferred valleys instead of joining a fixed group departure.",
      },
      {
        q: "Are northern Pakistan tours suitable for families with elders or kids?",
        a: "Family trips to Hunza, Skardu, Swat, and lower Neelum Valley work very well when booked privately or on highway-accessible routes. Our coordinators recommend gentle itineraries without steep treks and arrange comfortable stays with heating in colder months.",
      },
      {
        q: "Can we customize our stops, hotel tier, and departure city?",
        a: "Yes, every private and custom trip can be tailored by destination combination, number of days, stay comfort tier, private vehicle type, and add-ons such as bonfire and BBQ nights.",
      },
    ],
  },
  {
    category: "Seasons, Weather & Road Conditions",
    items: [
      {
        q: "When is the best time to visit northern Pakistan?",
        a: "Late spring to early autumn (April to October) offers the widest road access across Hunza, Skardu, Naran, Kumrat, Neelum, and Fairy Meadows. Winter (December to February) is best for snowy landscapes in Swat, Malam Jabba, and open highway routes.",
      },
      {
        q: "Which mountain passes close during the winter snow season?",
        a: "High passes and alpine plateaus—including Babusar Top, Deosai Plains, Lake Saif ul Malook, Ratti Gali Lake, and Katora Lake—typically close under heavy snow from late autumn through spring. We advise you honestly on open roads before booking.",
      },
      {
        q: "Can you visit Hunza or Swat in winter?",
        a: "Yes, Swat and Malam Jabba remain popular winter snow destinations from December through February, and Hunza can be visited via the Karakoram Highway when weather permits. Always confirm current road conditions with our team before setting dates.",
      },
    ],
  },
  {
    category: "Safety & Route Guidance",
    items: [
      {
        q: "Is Kumrat Valley safe for families and student groups?",
        a: "Kumrat Valley is visited regularly by families and student groups from May to September using local 4x4 jeeps from Thal. Because the forest track is rugged, Anazone pairs groups with experienced local drivers and guides who monitor weather and river conditions.",
      },
      {
        q: "How does Anazone handle sudden mountain weather or road blocks?",
        a: "Mountain weather in northern Pakistan can shift quickly. Our tour guides and 24-hour Rawalpindi team stay in touch with local route contacts and adjust sightseeing stops or alternate roads if landslides or snowfall affect a pass.",
      },
    ],
  },
  {
    category: "What's Included & Pricing",
    items: [
      {
        q: "What is included in every Anazone Adventures tour package?",
        a: "Every Anazone Adventures package includes coaster or private transport, hotel accommodation, an experienced tour guide, meals as stated in your package, and guided sightseeing. Optional 4x4 jeep legs or activities are clearly listed in your quote.",
      },
      {
        q: "How much does a northern Pakistan tour cost?",
        a: "Tour pricing depends on the route, number of days, group size, hotel category, pickup city, and travel season. Fixed weekly group tours list starting per-person PKR rates where available, while private and institutional trips are priced via custom quote.",
      },
      {
        q: "Are there any hidden charges after getting a WhatsApp quote?",
        a: "No, Anazone Adventures provides a clear breakdown of what is covered—transport, rooms, meals, and guide—before you confirm seats, so there are no surprise charges on the road.",
      },
    ],
  },
  {
    category: "Payments, Changes & Cancellations",
    items: [
      {
        q: "Does Anazone Adventures accept online payments on the website?",
        a: "No, there is no online payment gateway on this website. All inquiries, custom quotes, and booking confirmations are handled directly with our team over WhatsApp at 0314-9335187 or at our Rawalpindi office.",
      },
      {
        q: "Can I change my travel dates or group size after inquiring?",
        a: "Yes, message our team on WhatsApp as early as possible if your headcount or preferred dates change. We will explain any hotel or transport adjustments clearly before you finalize your booking.",
      },
      {
        q: "How do I contact Anazone Adventures for urgent help during a trip?",
        a: "Our Rawalpindi support line at 0314-9335187 (+92 314 9335187) and email anazoneadventures@gmail.com are monitored round the clock, in addition to the tour guide travelling with your group.",
      },
    ],
  },
];

export type QuickSpecs = {
  duration: string;
  bestSeason: string;
  difficulty: string;
  idealFor: string;
  departure: string;
};

export function getTripQuickSpecs(t: Pick<Trip, "name" | "location" | "days" | "nights" | "from_cities">): QuickSpecs {
  const txt = `${t.name} ${t.location}`.toLowerCase();
  const difficulty = /fairy|katora|jahaz|ratti|deosai|minimarg/.test(txt)
    ? "Moderate (includes optional jeep tracks or short alpine treks)"
    : "Easy to Moderate (highway & scenic valley travel)";
  const idealFor = t.days <= 4
    ? "Families, weekend travellers, student groups & couples"
    : "Families, explorers, university batches & private groups";
  return {
    duration: `${t.days} Days / ${t.nights ?? Math.max(0, t.days - 1)} Nights`,
    bestSeason: bestSeasonForTrip(t.name, t.location),
    difficulty,
    idealFor,
    departure: t.from_cities || "Rawalpindi / Islamabad",
  };
}

export function getDestDifficulty(slug: string): { difficulty: string; duration: string; idealFor: string } {
  switch (slug) {
    case "fairy-meadows":
      return { difficulty: "Moderate–Challenging (jeep + 3h trek)", duration: "5 Days / 4 Nights", idealFor: "Trekkers, student groups & adventure seekers" };
    case "kumrat":
      return { difficulty: "Moderate (4x4 track + optional hike)", duration: "4 Days / 3 Nights", idealFor: "Adventure groups, friends & universities" };
    case "skardu":
      return { difficulty: "Easy–Moderate (long scenic drives)", duration: "6–8 Days", idealFor: "Families, photographers & private groups" };
    case "hunza":
      return { difficulty: "Easy (paved Karakoram Highway)", duration: "5–8 Days", idealFor: "Couples, families, seniors & groups" };
    case "swat-and-kalam":
      return { difficulty: "Easy (Swat Motorway access)", duration: "3 Days / 2 Nights", idealFor: "Weekend trips, families & schools" };
    case "neelum":
      return { difficulty: "Easy–Moderate (chairlift/jeep legs)", duration: "4–5 Days", idealFor: "Families, couples & university tours" };
    default:
      return { difficulty: "Easy–Moderate", duration: "3–5 Days", idealFor: "Families, couples & group departures" };
  }
}

export function getTripQuestions(t: Pick<Trip, "name" | "location" | "days" | "nights" | "blurb" | "from_cities" | "departs" | "price_pkr">): QaItem[] {
  const from = t.from_cities || "Rawalpindi and Islamabad";
  const priceText = fmtPrice(t.price_pkr);
  const season = bestSeasonForTrip(t.name, t.location);
  const txt = `${t.name} ${t.location}`.toLowerCase();
  const familyAnswer = /fairy|katora|ratti/.test(txt)
    ? `The ${t.name} is well suited for active families, friends, and university groups because part of the route uses local 4x4 jeeps or short mountain walks. Tell us if you are travelling with young children or elders so we can adjust pacing or suggest a private vehicle.`
    : `Yes, the ${t.name} is safe and popular for families, couples, and student groups departing from ${from}. Our team uses vetted hotels and experienced mountain drivers, and you can choose between fixed group departures or a private car at your own pace.`;

  return [
    {
      q: `How many days are needed for ${t.name}?`,
      a: `Anazone Adventures runs the ${t.name} over ${t.days} days and ${t.nights ?? Math.max(0, t.days - 1)} nights from ${from}. That schedule gives enough time to cover ${t.blurb.replace(/\.$/, "")} without rushing between mountain stops.`,
    },
    {
      q: `How much does the ${t.name} cost?`,
      a: priceText
        ? `Public group departures for the ${t.name} start from ${priceText} per person, while final private or custom quotes depend on group size, hotel category, pickup city, and travel season. Message Anazone Adventures on WhatsApp at 0314-9335187 for an exact quote.`
        : `Pricing for the ${t.name} is provided on request because final cost depends on your group size, hotel tier, private vs. coaster transport, pickup city, and season. Message Anazone Adventures on WhatsApp at 0314-9335187 for a clear, no-obligation quote.`,
    },
    {
      q: `What is the best time to book ${t.name}?`,
      a: `${season} Because high passes and mountain roads depend on seasonal snowfall, our Rawalpindi team verifies route status before confirming your dates.`,
    },
    {
      q: `Is ${t.name} safe and suitable for families?`,
      a: familyAnswer,
    },
    {
      q: `What is included in the ${t.name} package?`,
      a: `Every ${t.name} booking includes coaster or private transport, hotel accommodation, an experienced tour guide, meals as specified in your package, and guided sightseeing. Any optional jeep tracks or personal expenses are clarified upfront in your WhatsApp quote.`,
    },
    {
      q: `How do I book ${t.name} or request a university group discount?`,
      a: `Tap "Get a quote on WhatsApp" on this page or message 0314-9335187 with your headcount, pickup city (${from}), and preferred dates. School, college, university, and corporate batches receive custom group quotes with no online payment needed to inquire.`,
    },
  ];
}

export function getDestinationQuestions(dest: DestinationGuide): QaItem[] {
  const specs = getDestDifficulty(dest.slug);
  return [
    {
      q: `What is the best time to visit ${dest.name}?`,
      a: `${dest.bestSeason} Anazone Adventures checks live road and pass openings from Rawalpindi before confirming any departure so your itinerary matches seasonal weather.`,
    },
    {
      q: `How many days are needed for a ${dest.name} tour?`,
      a: `Most travellers spend ${specs.duration} exploring ${dest.name} from Rawalpindi or Islamabad. That gives comfortable time for main highlights such as ${dest.highlights.slice(0, 3).join(", ")} without exhausting overnight drives.`,
    },
    {
      q: `How much does a ${dest.name} tour package cost?`,
      a: `The cost of a ${dest.name} tour depends on group size, trip duration, hotel standard, private vehicle vs. group coaster, departure city, and travel season. Message Anazone Adventures on WhatsApp at 0314-9335187 to get a clear, itemized quote the same day.`,
    },
    {
      q: `Is ${dest.name} safe for families, couples, and student groups?`,
      a: `Yes, ${dest.name} is a regular destination for families, honeymoon couples, and supervised university groups when travelled with experienced drivers and vetted hotels. Difficulty is ${specs.difficulty.toLowerCase()}, and Anazone matches transport and stays to your group's comfort.`,
    },
    {
      q: `Where do ${dest.name} tours depart from?`,
      a: `${dest.travelFrom} Public group packages feature fixed weekly pickups, while private family, couple, and university trips can depart on your chosen dates.`,
    },
    {
      q: `How do I book a ${dest.name} trip with Anazone Adventures?`,
      a: `Send your group size and travel month via WhatsApp at 0314-9335187 or through our quote form—there is no online payment on the website. Our Rawalpindi team replies the same day with route options, inclusions, and pricing.`,
    },
  ];
}

export function faqPageSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function howToBookSchema(steps: string[][]) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to book a northern Pakistan trip with Anazone Adventures",
    description: "Book a group, school, or private northern Pakistan tour from Rawalpindi in four simple steps via WhatsApp with no online checkout required.",
    totalTime: "PT15M",
    step: steps.map(([num, title, text], idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: `${num} ${title}`,
      text,
      url: absUrl("/#how"),
    })),
  };
}

export const AEO_BLOG_QUESTIONS: { destination: string; questions: string[] }[] = [
  {
    destination: "Hunza Valley",
    questions: [
      "What is the best month to see cherry and apricot blossoms in Hunza Valley?",
      "Can you reach Hunza Valley from Islamabad by road in winter?",
      "How many days are enough for a Hunza tour from Rawalpindi?",
      "What are the must-visit forts and lakes in Karimabad and Upper Hunza?",
      "Is Attabad Lake boating open all year round?",
    ],
  },
  {
    destination: "Skardu & Deosai",
    questions: [
      "When does Deosai National Park open and close each year?",
      "Skardu by road vs. flight: how long does the drive from Islamabad take?",
      "What is the difference between Upper Kachura Lake and Shangrila Resort?",
      "How many days do you need for Skardu, Shigar, and Deosai Plains?",
      "What affects the cost of a private family tour to Skardu?",
    ],
  },
  {
    destination: "Neelum Valley (Azad Kashmir)",
    questions: [
      "How do you reach Arang Kel from Kel, and is the hike steep for families?",
      "When is Ratti Gali Lake accessible by jeep from Dowarian?",
      "Is Neelum Valley open for snowfall tours in December and January?",
      "What is the difference between a 4-day Neelum tour and a 5-day Taobat tour?",
      "Do you need a special permit or CNIC for Neelum Valley checkpoints?",
    ],
  },
  {
    destination: "Swat & Kalam",
    questions: [
      "Is Malam Jabba chairlift and skiing open in January and February?",
      "How long is the drive from Rawalpindi to Kalam via the Swat Motorway?",
      "Can normal cars reach Mahodand Lake or is a 4x4 jeep required?",
      "What can you cover on a 3-day weekend tour to Swat and Kalam?",
      "Is Swat Valley good for first-time family winter trips in Pakistan?",
    ],
  },
  {
    destination: "Kumrat, Naran & Fairy Meadows",
    questions: [
      "When does Babusar Top open for Naran to Hunza travel?",
      "How difficult is the hike from Tato village to Fairy Meadows and Beyal Camp?",
      "Is Kumrat Valley safe for university student trips and camping?",
      "How long does the trek from Jahaz Banda to Katora Lake take?",
      "What warm gear should you pack for Lake Saif ul Malook and Naran?",
    ],
  },
  {
    destination: "Booking, Groups & General Northern Pakistan",
    questions: [
      "How much does a university group trip from Rawalpindi or Islamabad cost?",
      "What is included in an Anazone Adventures coaster package vs. private trip?",
      "How far in advance should colleges book group tours for peak summer or snow?",
      "What happens if a mountain road closes due to rain or snowfall during a tour?",
      "How do couples and families book a separate heated room on a private trip?",
    ],
  },
];
