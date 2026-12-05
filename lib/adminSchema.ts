// What the admin panel can edit. Used by the admin UI (to build forms) and the server (to validate).
// Only tables/columns listed here can be written through /api/admin/items.

export type FieldType = "text" | "textarea" | "number" | "image" | "video" | "lines" | "checkbox" | "select" | "date";
export type Field = {
  key: string; label: string; type: FieldType;
  required?: boolean; max?: number; help?: string; placeholder?: string;
  options?: { value: string; label: string }[];
  min?: number; maxNum?: number; wide?: boolean;
};
export type Collection = {
  table: "trips" | "places" | "gallery" | "faqs" | "videos" | "reviews";
  label: string; singular: string;
  sortable: boolean;            // has a `sort` column (up/down buttons)
  titleKey: string; subtitle?: (row: Record<string, unknown>) => string;
  fields: Field[];
  defaults: Record<string, unknown>;
};

const pkr = (v: unknown) => (v ? `PKR ${Number(v).toLocaleString("en-US")}` : "Price on request");

export const COLLECTIONS: Record<Collection["table"], Collection> = {
  trips: {
    table: "trips", label: "Signature trips & pricing", singular: "trip", sortable: true, titleKey: "name",
    subtitle: (r) => `${r.days}D/${r.nights ?? Number(r.days) - 1}N · ${pkr(r.price_pkr)} · ${r.departs || "dates on request"}${r.published ? "" : " · HIDDEN"}`,
    defaults: { published: 1, days: 4, nights: 3, highlights: "[]" },
    fields: [
      { key: "name", label: "Tour title", type: "text", required: true, max: 140, wide: true },
      { key: "location", label: "Location tag", type: "text", max: 80, placeholder: "e.g. Hunza" },
      { key: "slug", label: "Web address (slug)", type: "text", max: 80, help: "Leave empty to make one from the title. Changing it breaks old links." },
      { key: "days", label: "Days", type: "number", required: true, min: 1, maxNum: 30 },
      { key: "nights", label: "Nights", type: "number", min: 0, maxNum: 30 },
      { key: "price_pkr", label: "Price per person (PKR)", type: "number", min: 0, maxNum: 10000000, help: "Leave empty for \"Price on request\"." },
      { key: "departs", label: "Departs", type: "text", max: 120, placeholder: "e.g. Every Tuesday & Friday night" },
      { key: "from_cities", label: "Pickup cities", type: "text", max: 160, placeholder: "e.g. Lahore or Islamabad" },
      { key: "next_departure", label: "Next departure date", type: "date" },
      { key: "blurb", label: "Summary (card)", type: "textarea", required: true, max: 300, wide: true },
      { key: "highlights", label: "Highlights (one per line)", type: "lines", max: 120, wide: true },
      { key: "description", label: "Full description / day-by-day itinerary (blank line = new paragraph)", type: "textarea", max: 5000, wide: true },
      { key: "img", label: "Photo", type: "image", wide: true },
      { key: "published", label: "Show on website", type: "checkbox" },
    ],
  },
  places: {
    table: "places", label: "Destinations (Where will you wake up?)", singular: "destination", sortable: true, titleKey: "name",
    subtitle: (r) => String(r.sub || ""), defaults: {},
    fields: [
      { key: "name", label: "Name", type: "text", required: true, max: 60 },
      { key: "sub", label: "Places (subtitle)", type: "text", max: 120, placeholder: "e.g. Attabad, Passu, Khunjerab" },
      { key: "img", label: "Photo", type: "image", wide: true },
    ],
  },
  gallery: {
    table: "gallery", label: "Scenic spots gallery", singular: "photo", sortable: true, titleKey: "cap",
    subtitle: (r) => `${r.area || ""}${r.tall ? " · tall" : ""}`, defaults: {},
    fields: [
      { key: "cap", label: "Caption", type: "text", required: true, max: 80 },
      { key: "area", label: "Area", type: "text", max: 80 },
      { key: "img", label: "Photo", type: "image", required: true, wide: true },
      { key: "tall", label: "Tall tile", type: "checkbox" },
    ],
  },
  videos: {
    table: "videos", label: "Guest & social videos", singular: "video", sortable: true, titleKey: "title",
    subtitle: (r) => `${String(r.kind).toUpperCase()} · ${r.src}${r.published ? "" : " · HIDDEN"}`, defaults: { kind: "youtube", published: 1 },
    fields: [
      { key: "kind", label: "Type", type: "select", required: true, options: [
        { value: "youtube", label: "YouTube" }, { value: "facebook", label: "Facebook reel / video" },
        { value: "instagram", label: "Instagram reel / post" }, { value: "tiktok", label: "TikTok" }, { value: "mp4", label: "Video file (.mp4)" }] },
      { key: "src", label: "Link or file", type: "video", required: true, max: 500, wide: true,
        help: "Paste the YouTube / Facebook / Instagram / TikTok link (share links work), or upload a short .mp4 (max 4 MB)." },
      { key: "title", label: "Title", type: "text", required: true, max: 120, wide: true },
      { key: "caption", label: "Caption (guest name, trip...)", type: "text", max: 140, wide: true },
      { key: "poster", label: "Cover image (optional; YouTube makes its own)", type: "image", wide: true },
      { key: "published", label: "Show on website", type: "checkbox" },
    ],
  },
  faqs: {
    table: "faqs", label: "FAQs", singular: "question", sortable: true, titleKey: "q", defaults: {},
    fields: [
      { key: "q", label: "Question", type: "text", required: true, max: 200, wide: true },
      { key: "a", label: "Answer", type: "textarea", required: true, max: 2000, wide: true },
    ],
  },
  reviews: {
    table: "reviews", label: "Guest reviews", singular: "review", sortable: false, titleKey: "name",
    subtitle: (r) => `${"★".repeat(Number(r.stars) || 0)} · ${r.trip || "—"} · ${r.approved ? "Published" : "Waiting for approval"}`,
    defaults: { stars: 5, approved: 1 },
    fields: [
      { key: "name", label: "Guest name", type: "text", required: true, max: 80 },
      { key: "trip", label: "Trip", type: "text", max: 120 },
      { key: "stars", label: "Rating", type: "select", required: true, options: [5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: `${n} stars` })) },
      { key: "text", label: "Review", type: "textarea", required: true, max: 1500, wide: true },
      { key: "approved", label: "Published on website", type: "checkbox" },
    ],
  },
};

// Settings form (single record)
export const SETTINGS_GROUPS: { title: string; fields: Field[] }[] = [
  { title: "Hero", fields: [
    { key: "heroHeadline", label: "Headline (one line per row)", type: "textarea", required: true, max: 120, wide: true },
    { key: "heroSupport", label: "Text under the featured card", type: "textarea", max: 300, wide: true },
    { key: "heroBackground", label: "Background photo", type: "image", required: true, wide: true },
    { key: "heroForeground", label: "Mountain cutout (same photo, sky transparent; empty = soft fade)", type: "image", wide: true,
      help: "Must match the background exactly. Make one with scripts/make-foreground.py, or leave empty when you change the background." },
    { key: "heroFeaturedSlug", label: "Featured trip (web address, e.g. hunza-valley)", type: "text", max: 80 },
    { key: "heroFeaturedLocation", label: "Featured card location", type: "text", max: 80 },
    { key: "heroFeaturedVideo", label: "Featured card video (.mp4, portrait)", type: "video", wide: true },
    { key: "heroFeaturedPoster", label: "Featured card poster image", type: "image", wide: true },
  ] },
  { title: "Group & private trip cards", fields: [
    { key: "groupImage", label: "Schools, colleges & universities photo", type: "image", wide: true },
    { key: "privateImage", label: "Couples & private trips photo", type: "image", wide: true },
  ] },
  { title: "Contact", fields: [
    { key: "phone", label: "Phone (as shown)", type: "text", required: true, max: 30 },
    { key: "whatsapp", label: "WhatsApp number (international, digits only)", type: "text", required: true, max: 20, placeholder: "923149335187" },
    { key: "email", label: "Email", type: "text", required: true, max: 120 },
    { key: "address", label: "Address / hours", type: "text", max: 160, wide: true },
  ] },
  { title: "Social links (empty = hidden)", fields: [
    { key: "instagram", label: "Instagram", type: "text", max: 300, wide: true },
    { key: "youtube", label: "YouTube", type: "text", max: 300, wide: true },
    { key: "tiktok", label: "TikTok", type: "text", max: 300, wide: true },
    { key: "facebook", label: "Facebook", type: "text", max: 300, wide: true },
  ] },
];
