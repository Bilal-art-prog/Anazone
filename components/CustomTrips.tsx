"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { greet, waLink } from "@/lib/data";
import { validateInquiry } from "@/lib/validate";
import { useSubmit } from "@/lib/submit";

type PresetId = "couples" | "family" | "campus" | "corporate";

type Preset = {
  id: PresetId;
  tag: string;
  capacityBadge: string;
  title: string;
  blurb: string;
  img: string;
  perks: string[];
  defaultDays: string;
  defaultPeople: string;
  defaultTier: string;
  defaultDestinations: string[];
  defaultExtras: string[];
  inquiryKind: "private" | "group";
};

const DESTINATIONS = [
  "Hunza Valley",
  "Skardu",
  "Neelum Valley",
  "Swat & Kalam",
  "Naran & Kaghan",
  "Kumrat Valley",
  "Fairy Meadows",
  "Murree & Galiyat",
];

const DURATIONS = ["3 Days", "4 Days", "5 Days", "6 Days", "8+ Days"];
const CITIES = ["Rawalpindi / Islamabad", "Lahore", "Faisalabad", "Other City"];
const TIERS = [
  { id: "Standard Cozy", note: "Clean heated rooms & reliable transport" },
  { id: "Deluxe Winter", note: "Scenic stays, heaters & private vehicle" },
  { id: "Luxury Boutique", note: "Top resorts, VIP Prado/SUV & concierge" },
];
const EXTRAS = ["Private Vehicle", "Bonfire & BBQ Night", "Photography / Drone", "Dedicated Trip Lead"];

const CheckIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill="var(--lime)" />
    <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#141613" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function CustomTrips({ groupImage, privateImage }: { groupImage?: string; privateImage?: string }) {
  const studioRef = useRef<HTMLDivElement>(null);

  const presets: Preset[] = [
    {
      id: "couples",
      tag: "Private & Honeymoon",
      capacityBadge: "2 Guests",
      title: "Couples & Honeymoon Escape",
      blurb: "Private sedan or 4x4, heated scenic rooms, zero crowds, and a relaxed pace tailored around just the two of you.",
      img: privateImage && privateImage !== "/img/shangrila.jpg" ? privateImage : "/img/winter/winter-neelum-cabins.jpg",
      perks: ["Private car & driver", "Heated couple suite", "Bonfire & flexible stops"],
      defaultDays: "5 Days",
      defaultPeople: "2",
      defaultTier: "Luxury Boutique",
      defaultDestinations: ["Hunza Valley"],
      defaultExtras: ["Private Vehicle", "Bonfire & BBQ Night"],
      inquiryKind: "private",
    },
    {
      id: "family",
      tag: "Family Retreat",
      capacityBadge: "4–14 Guests",
      title: "Private Family & Friends",
      blurb: "Connected family rooms, comfortable Grand Cabin or Prado, elderly-friendly pacing, and handpicked snow spots.",
      img: "/img/winter/winter-skardu-valley.jpg",
      perks: ["Grand Cabin / SUV", "Adjoining family suites", "All-meals option available"],
      defaultDays: "4 Days",
      defaultPeople: "6",
      defaultTier: "Deluxe Winter",
      defaultDestinations: ["Swat & Kalam"],
      defaultExtras: ["Private Vehicle", "Dedicated Trip Lead"],
      inquiryKind: "private",
    },
    {
      id: "campus",
      tag: "Educational Groups",
      capacityBadge: "20–120+ Students",
      title: "Schools, Colleges & Universities",
      blurb: "Special student-discounted group rates with executive coasters, supervised coordinators, and unforgettable bonfire nights.",
      img: groupImage || "/img/media/group-sharan.jpg",
      perks: ["Special campus discounts", "Supervised coordinators", "Bonfire & musical night"],
      defaultDays: "3 Days",
      defaultPeople: "35",
      defaultTier: "Standard Cozy",
      defaultDestinations: ["Neelum Valley"],
      defaultExtras: ["Bonfire & BBQ Night", "Dedicated Trip Lead"],
      inquiryKind: "group",
    },
    {
      id: "corporate",
      tag: "Corporate & Teams",
      capacityBadge: "10–80+ Team",
      title: "Corporate Offsite & Retreats",
      blurb: "Seamless executive travel for teams and startups—custom branding, team-building activities, and end-to-end logistics.",
      img: "/img/winter/winter-hunza-bridge.jpg",
      perks: ["Executive fleet & stays", "Team-building & BBQ", "Photo & drone coverage"],
      defaultDays: "4 Days",
      defaultPeople: "20",
      defaultTier: "Luxury Boutique",
      defaultDestinations: ["Naran & Kaghan"],
      defaultExtras: ["Private Vehicle", "Bonfire & BBQ Night", "Photography / Drone"],
      inquiryKind: "group",
    },
  ];

  const [activeId, setActiveId] = useState<PresetId>("couples");
  const [destinations, setDestinations] = useState<string[]>(["Hunza Valley"]);
  const [days, setDays] = useState("5 Days");
  const [people, setPeople] = useState("2");
  const [city, setCity] = useState("Rawalpindi / Islamabad");
  const [tier, setTier] = useState("Deluxe Winter");
  const [extras, setExtras] = useState<string[]>(["Private Vehicle", "Bonfire & BBQ Night"]);
  const [dates, setDates] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");

  const { loading, errors, error, done, submit, reset } = useSubmit();
  const activePreset = presets.find((p) => p.id === activeId) ?? presets[0];

  function applyPreset(p: Preset, scrollToBuilder = false) {
    setActiveId(p.id);
    setDestinations(p.defaultDestinations);
    setDays(p.defaultDays);
    setPeople(p.defaultPeople);
    setTier(p.defaultTier);
    setExtras(p.defaultExtras);
    if (done) reset();
    if (scrollToBuilder && studioRef.current && window.innerWidth < 1024) {
      studioRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function toggleItem(list: string[], item: string, setter: (v: string[]) => void, keepOne = false) {
    if (list.includes(item)) {
      if (keepOne && list.length === 1) return;
      setter(list.filter((x) => x !== item));
    } else {
      setter([...list, item]);
    }
  }

  const destLabel = destinations.join(" + ");
  const tripSummary = `Custom ${activePreset.tag}: ${destLabel} (${days})`;
  const waMessage =
    `${greet}${name.trim() ? `My name is ${name.trim()}. ` : ""}` +
    `I want to plan a customized trip:\n` +
    `- Style: ${activePreset.title}\n` +
    `- Destination(s): ${destLabel}\n` +
    `- Duration: ${days}\n` +
    `- Group size: ${people || "Flexible"} guests\n` +
    `- Departure from: ${city}\n` +
    `- Stay comfort: ${tier}\n` +
    `${extras.length ? `- Extras: ${extras.join(", ")}\n` : ""}` +
    `${dates.trim() ? `- Preferred dates: ${dates.trim()}\n` : ""}` +
    `${notes.trim() ? `- Notes: ${notes.trim()}\n` : ""}` +
    `Please share an itinerary & quote.`;

  async function onSaveRequest(e: React.FormEvent) {
    e.preventDefault();
    const details = [
      `Style: ${activePreset.title}`,
      `Destinations: ${destLabel}`,
      `Duration: ${days}`,
      `Departure: ${city}`,
      `Comfort: ${tier}`,
      extras.length ? `Extras: ${extras.join(", ")}` : "",
      notes.trim() ? `Notes: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join(" | ");

    const payload = {
      kind: activePreset.inquiryKind,
      name,
      phone,
      email: "",
      trip: tripSummary.slice(0, 120),
      people: people.replace(/\D/g, "").slice(0, 4),
      dates: dates.trim() || "Flexible",
      message: details,
      website,
    };
    await submit("/api/inquiries", payload, validateInquiry(payload).errors);
  }

  return (
    <section id="schools" className="mx-auto max-w-[1240px] px-7 pt-32">
      {/* Header */}
      <div className="reveal flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="dest-eyebrow">Custom &amp; Group Trips &middot; Built Around You</div>
          <h2 className="h-sans mt-3 text-[clamp(34px,4.6vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]">
            Customized trips, <span className="h-serif font-normal">your way</span>
          </h2>
        </div>
        <div>
          <p className="max-w-[460px] text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>
            Pick a pre-made private package or build your own winter route in seconds—private transport, heated rooms, and same-day quotes.
          </p>
          <div className="mt-2.5 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/schools-colleges-universities" className="underline">Schools &amp; universities guide &rarr;</Link>
            <Link href="/couples-private-trips" className="underline">Couples &amp; private trips &rarr;</Link>
          </div>
        </div>
      </div>

      {/* 4 Pre-Made Customized Trip Cards */}
      <div className="reveal mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {presets.map((p) => {
          const isActive = p.id === activeId;
          return (
            <article key={p.id} className={`cpack-card tilt ${isActive ? "is-active" : ""}`}>
              <button
                type="button"
                onClick={() => applyPreset(p, true)}
                className="cpack-media text-left"
              >
                <span className="sr-only">Select {p.title}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={p.title} width={1024} height={764} className="cpack-img" loading="lazy" />
                <span className="cpack-tag">{p.tag}</span>
                <span className="cpack-cap">{p.capacityBadge}</span>
              </button>

              <div className="cpack-body">
                <h3 className="h-sans text-[18px] font-bold leading-snug">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed" style={{ color: "var(--muted)" }}>
                  {p.blurb}
                </p>
                <ul className="mt-3.5 grid gap-1.5 text-[13.5px]">
                  {p.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <CheckIcon />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="cpack-foot">
                <button
                  type="button"
                  onClick={() => applyPreset(p, true)}
                  className={isActive ? "btn-3d w-full justify-center" : "cpack-btn"}
                >
                  <span>{isActive ? "Selected below" : "Customize this trip"}</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Bespoke Trip Studio */}
      <div ref={studioRef} className="reveal cstudio mt-8">
        <div className="cstudio-left">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="cstudio-eyebrow">Interactive Trip Builder</span>
              <h3 className="h-sans mt-1.5 text-[clamp(24px,3vw,34px)] font-semibold leading-tight text-white">
                Build your custom package
              </h3>
            </div>
            <span className="cstudio-badge">{activePreset.tag}</span>
          </div>

          {/* Step 1: Trip style */}
          <div className="mt-6">
            <div className="cstudio-label">1. Trip style</div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => applyPreset(p, false)}
                  className={`cchip ${activeId === p.id ? "on" : ""}`}
                >
                  {p.tag}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Destinations */}
          <div className="mt-6">
            <div className="flex items-baseline justify-between gap-2">
              <div className="cstudio-label">2. Choose destination(s)</div>
              <span className="text-xs text-white/75">Select one or combine multiple</span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {DESTINATIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => toggleItem(destinations, d, setDestinations, true)}
                  className={`cchip ${destinations.includes(d) ? "on" : ""}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Duration, Guests, Departure City */}
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <div className="cstudio-label">3. Trip duration</div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {DURATIONS.map((d) => (
                  <button key={d} type="button" onClick={() => setDays(d)} className={`cchip ${days === d ? "on" : ""}`}>
                    {d}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="cstudio-label">4. Group size &amp; departure city</div>
              <div className="mt-2.5 grid grid-cols-[110px_1fr] gap-2.5">
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={people}
                  onChange={(e) => setPeople(e.target.value)}
                  className="cinput"
                  placeholder="Guests"
                  aria-label="Number of guests"
                />
                <select value={city} onChange={(e) => setCity(e.target.value)} className="cinput" aria-label="Departure city">
                  {CITIES.map((c) => (
                    <option key={c} value={c} className="text-[#141915]">
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Step 5: Comfort Tier & Extras */}
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <div className="cstudio-label">5. Comfort level</div>
              <div className="mt-2.5 grid gap-2">
                {TIERS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTier(t.id)}
                    className={`ctier ${tier === t.id ? "on" : ""}`}
                  >
                    <span className="font-semibold">{t.id}</span>
                    <small>{t.note}</small>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="cstudio-label">6. Winter extras &amp; dates</div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {EXTRAS.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => toggleItem(extras, ex, setExtras, false)}
                    className={`cchip ${extras.includes(ex) ? "on" : ""}`}
                  >
                    {ex}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                className="cinput mt-3"
                placeholder="Preferred dates / month (e.g. Dec 20–24)"
                aria-label="Preferred dates"
              />
            </div>
          </div>
        </div>

        {/* Right column: Instant Summary & Easy Booking */}
        <div className="cstudio-right">
          <div className="cstudio-summary">
            <div className="text-[11px] font-bold uppercase tracking-[.14em] text-[#D7F536]">Live Trip Summary</div>
            <div className="h-sans mt-1.5 text-xl font-semibold text-white">{destLabel}</div>
            <dl className="cstudio-dl mt-4">
              <div><dt>Style</dt><dd>{activePreset.tag}</dd></div>
              <div><dt>Duration</dt><dd>{days}</dd></div>
              <div><dt>Guests</dt><dd>{people ? `${people} people` : "Flexible"}</dd></div>
              <div><dt>From</dt><dd>{city}</dd></div>
              <div><dt>Comfort</dt><dd>{tier}</dd></div>
              <div><dt>Dates</dt><dd>{dates.trim() || "Flexible"}</dd></div>
            </dl>
            {extras.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {extras.map((ex) => (
                  <span key={ex} className="rounded-full bg-white/10 px-2.5 py-1 text-[11.5px] text-white/90">
                    &#10003; {ex}
                  </span>
                ))}
              </div>
            )}
          </div>

          {done ? (
            <div className="mt-5 grid gap-3 rounded-[22px] bg-white/10 p-5 text-center text-white" role="status">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-xl font-bold text-[#141613]" style={{ background: "var(--lime)" }}>
                &#10003;
              </div>
              <div className="h-sans text-lg font-semibold">Custom trip request saved!</div>
              <p className="text-sm text-white/80">
                Our team will contact you on {phone} the same day with your tailored quote. Want an instant reply right now?
              </p>
              <a href={waLink(waMessage)} target="_blank" rel="noopener noreferrer" className="btn-3d w-full justify-center">
                <span>Send on WhatsApp now</span>
              </a>
              <button type="button" onClick={reset} className="text-xs text-white/65 underline">
                Modify trip details
              </button>
            </div>
          ) : (
            <form onSubmit={onSaveRequest} className="mt-5 grid gap-2.5" noValidate>
              <div className="text-xs font-medium text-white/75">
                Tap WhatsApp for an instant quote, or enter your contact below for a same-day callback:
              </div>
              <div>
                <input
                  className={`cinput ${errors.name ? "cinput-err" : ""}`}
                  placeholder="Your name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <div className="mt-1 text-xs text-[#ff9f89]">{errors.name}</div>}
              </div>
              <div>
                <input
                  className={`cinput ${errors.phone ? "cinput-err" : ""}`}
                  placeholder="Phone / WhatsApp *"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && <div className="mt-1 text-xs text-[#ff9f89]">{errors.phone}</div>}
              </div>
              <textarea
                rows={2}
                className="cinput"
                placeholder="Any special request (kids, room type, pickup spot)..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
              <div className="hp" aria-hidden="true">
                <label>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
              </div>
              {error && <div className="rounded-xl bg-red-500/20 p-2.5 text-xs text-red-200">{error}</div>}

              <div className="mt-1 grid gap-2.5">
                <a href={waLink(waMessage)} target="_blank" rel="noopener noreferrer" className="btn-3d w-full justify-center">
                  <span>Book on WhatsApp</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9" />
                  </svg>
                </a>
                <button type="submit" disabled={loading} className="cstudio-submit">
                  {loading ? <><span className="spinner" /> Saving request...</> : "Save & Request Callback"}
                </button>
              </div>
              <p className="mt-1 text-center text-[12px] text-white/75">
                No payment required now &middot; Same-day quote from Rawalpindi
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
