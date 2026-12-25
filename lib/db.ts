import "server-only";
import postgres from "postgres";
import { seedTrips, seedPlaces, seedGallery, seedFaqs, slugify } from "@/lib/data";
import { packageSeeds, PACKAGES_VERSION, locationOnly } from "@/lib/packages";
import { SITE_DEFAULTS, SETTING_KEYS, type SiteSettings } from "@/lib/site";

export type Trip = {
  id: number; slug: string; name: string; days: number; blurb: string; description: string;
  img: string; g: string; next_departure: string | null; published: number; sort: number;
  location: string; nights: number | null; departs: string; from_cities: string;
  price_pkr: number | null; highlights: string; // highlights = JSON array of strings
};
export const tripHighlights = (t: Pick<Trip, "highlights" | "blurb">): string[] => {
  try { const h = JSON.parse(t.highlights || "[]"); if (Array.isArray(h) && h.length) return h.map(String); } catch {}
  return t.blurb.replace(/\.$/, "").split(/,\s*|\s+and\s+/).filter(Boolean); // older trips: derive from the short description
};
export type Place = { id: number; name: string; sub: string; img: string; g: string; sort: number };
export type GalleryItem = { id: number; img: string; cap: string; area: string; tall: number; sort: number };
export type Review = { id: number; name: string; trip: string; stars: number; text: string; approved: number; created_at: string };
export type Faq = { id: number; q: string; a: string; sort: number };
export type VideoKind = "youtube" | "facebook" | "instagram" | "tiktok" | "mp4";
export type Video = { id: number; kind: VideoKind; src: string; title: string; caption: string; poster: string; published: number; sort: number };
export type Inquiry = {
  id: number; kind: string; name: string; phone: string; email: string; trip: string; people: string;
  dates: string; message: string; status: string; created_at: string;
};

// Postgres (Supabase). DATABASE_URL = SESSION pooler URI (port 5432). The transaction pooler (6543) hangs on parallel queries with postgres.js.
type Sql = postgres.Sql;
const g = globalThis as unknown as { __anazoneSql?: Sql; __anazoneReady?: Promise<void> };

function client(): Sql {
  if (!g.__anazoneSql) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set (see .env.example).");
    // On Vercel each function instance gets its own pool; keep it at 1 so many instances don't use up Supabase's pool (15).
    const single = !!process.env.VERCEL || process.env.NEXT_PHASE === "phase-production-build";
    g.__anazoneSql = postgres(url, { prepare: false, ssl: "require", max: single ? 1 : 3, idle_timeout: single ? 5 : 15, onnotice: () => {} });
  }
  return g.__anazoneSql;
}

const NOW = "to_char(now() AT TIME ZONE 'UTC', 'YYYY-MM-DD HH24:MI:SS')";

async function init(sql: Sql) {
  try {
    const done = await sql`SELECT 1 FROM meta WHERE key = 'office-address-v1'`;
    if (done.length > 0) return;
  } catch {}
  await sql.unsafe(`
    CREATE TABLE IF NOT EXISTS trips (
      id SERIAL PRIMARY KEY, slug TEXT NOT NULL UNIQUE, name TEXT NOT NULL, days INTEGER NOT NULL,
      blurb TEXT NOT NULL DEFAULT '', description TEXT NOT NULL DEFAULT '', img TEXT NOT NULL DEFAULT '', g TEXT NOT NULL DEFAULT '',
      next_departure TEXT, published INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0,
      location TEXT NOT NULL DEFAULT '', nights INTEGER, departs TEXT NOT NULL DEFAULT '', from_cities TEXT NOT NULL DEFAULT '',
      price_pkr INTEGER, highlights TEXT NOT NULL DEFAULT '[]'
    );
    CREATE TABLE IF NOT EXISTS places (id SERIAL PRIMARY KEY, name TEXT NOT NULL, sub TEXT NOT NULL DEFAULT '', img TEXT NOT NULL DEFAULT '', g TEXT NOT NULL DEFAULT '', sort INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS gallery (id SERIAL PRIMARY KEY, img TEXT NOT NULL, cap TEXT NOT NULL, area TEXT NOT NULL DEFAULT '', tall INTEGER NOT NULL DEFAULT 0, sort INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS faqs (id SERIAL PRIMARY KEY, q TEXT NOT NULL, a TEXT NOT NULL, sort INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS reviews (
      id SERIAL PRIMARY KEY, name TEXT NOT NULL, trip TEXT NOT NULL DEFAULT '', stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5), text TEXT NOT NULL,
      approved INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT ${NOW}
    );
    CREATE TABLE IF NOT EXISTS inquiries (
      id SERIAL PRIMARY KEY, kind TEXT NOT NULL DEFAULT 'quote', name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT NOT NULL DEFAULT '',
      trip TEXT NOT NULL DEFAULT '', people TEXT NOT NULL DEFAULT '', dates TEXT NOT NULL DEFAULT '', message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new', created_at TEXT NOT NULL DEFAULT ${NOW}
    );
    CREATE INDEX IF NOT EXISTS idx_inquiries_created ON inquiries(created_at);
    CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS videos (
      id SERIAL PRIMARY KEY, kind TEXT NOT NULL, src TEXT NOT NULL, title TEXT NOT NULL, caption TEXT NOT NULL DEFAULT '',
      poster TEXT NOT NULL DEFAULT '', published INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT);
    ALTER TABLE trips ENABLE ROW LEVEL SECURITY; ALTER TABLE places ENABLE ROW LEVEL SECURITY; ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
    ALTER TABLE faqs ENABLE ROW LEVEL SECURITY; ALTER TABLE reviews ENABLE ROW LEVEL SECURITY; ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
    ALTER TABLE settings ENABLE ROW LEVEL SECURITY; ALTER TABLE videos ENABLE ROW LEVEL SECURITY; ALTER TABLE meta ENABLE ROW LEVEL SECURITY;
  `);

  // first run on an empty database: seed starter content (one-time steps are tracked in meta)
  await sql.begin(async (tx) => {
    const has = async (k: string) => (await tx`SELECT 1 FROM meta WHERE key = ${k}`).length > 0;
    const mark = (k: string) => tx`INSERT INTO meta (key, value) VALUES (${k}, now()::text) ON CONFLICT (key) DO NOTHING`;
    const empty = async (t: string) => (await tx.unsafe(`SELECT COUNT(*)::int c FROM ${t}`))[0].c === 0;

    if (!(await has("seed-v1"))) {
      if (await empty("trips")) for (const [i, t] of seedTrips.entries())
        await tx`INSERT INTO trips (slug,name,days,blurb,img,g,sort) VALUES (${slugify(t.name)},${t.name},${t.days},${t.blurb},${t.img ?? ""},${t.g},${i})`;
      if (await empty("places")) for (const [i, p] of seedPlaces.entries())
        await tx`INSERT INTO places (name,sub,img,g,sort) VALUES (${p.name},${p.sub},${p.img ?? ""},${p.g},${i})`;
      if (await empty("gallery")) for (const [i, x] of seedGallery.entries())
        await tx`INSERT INTO gallery (img,cap,area,tall,sort) VALUES (${x.img},${x.cap},${x.area},${x.tall ? 1 : 0},${i})`;
      if (await empty("faqs")) for (const [i, [q, a]] of seedFaqs.entries())
        await tx`INSERT INTO faqs (q,a,sort) VALUES (${q},${a},${i})`;
      await mark("seed-v1");
    }
    if (!(await has("videos-v1"))) {
      const vids: [string, string, string][] = [
        ["SBWfRR1gjLk", "120+ happy faces at Sharan, only with Anazone", ""], ["w-1APfMdBHw", "A memorable night of 2k26!", ""],
        ["X6gtlLIkXL0", "One day. One valley. Countless memories!", ""], ["pRqjl4v9iXQ", "They came as guests, but left as family", ""],
      ];
      for (const [i, [src, title, caption]] of vids.entries())
        await tx`INSERT INTO videos (kind, src, title, caption, sort) VALUES ('youtube', ${src}, ${title}, ${caption}, ${i})`;
      await mark("videos-v1");
    }
    if (!(await has(PACKAGES_VERSION))) {
      for (const [i, p] of packageSeeds.entries()) {
        const hl = JSON.stringify(p.highlights);
        const exists = (await tx`SELECT id FROM trips WHERE slug = ${p.slug}`).length > 0;
        if (exists) await tx`UPDATE trips SET name=${p.name}, location=${p.location}, days=${p.days}, nights=${p.nights}, blurb=${p.blurb}, highlights=${hl},
          departs=${p.departs}, from_cities=${p.from}, price_pkr=${p.price}, sort=${i}, img=COALESCE(${p.img ?? null}, img), g=COALESCE(${p.g ?? null}, g), published=1 WHERE slug=${p.slug}`;
        else await tx`INSERT INTO trips (slug,name,location,days,nights,blurb,highlights,departs,from_cities,price_pkr,img,g,sort,published)
          VALUES (${p.slug},${p.name},${p.location},${p.days},${p.nights},${p.blurb},${hl},${p.departs},${p.from},${p.price},${p.img ?? ""},${p.g ?? ""},${i},1)`;
      }
      let sort = packageSeeds.length;
      for (const [slug, location] of Object.entries(locationOnly))
        await tx`UPDATE trips SET location = ${location}, sort = ${sort++} WHERE slug = ${slug} AND location = ''`;
      await mark(PACKAGES_VERSION);
    }
    if (!(await has("winter-media-v1"))) {
      for (const p of seedPlaces)
        if (p.img) await tx`UPDATE places SET img = ${p.img} WHERE name = ${p.name}`;
      for (const p of packageSeeds)
        if (p.img) await tx`UPDATE trips SET img = ${p.img} WHERE slug = ${p.slug}`;
      await tx`UPDATE trips SET img = ${"/img/winter/winter-kumrat-pines.jpg"} WHERE slug = ${"kumrat-valley"}`;
      await tx`UPDATE trips SET img = ${"/img/winter/winter-naran-pine-river.jpg"} WHERE slug = ${"swat-and-kalam"}`;
      for (const x of seedGallery)
        await tx`UPDATE gallery SET img = ${x.img} WHERE cap = ${x.cap}`;
      await mark("winter-media-v1");
    }
    if (!(await has("office-address-v1"))) {
      await tx`UPDATE faqs SET a = ${"Our office is at Office No. 6, Al-Mustafa Plaza, Satellite Town, 6th Road, Rawalpindi (open 24 hours). Call or WhatsApp 0314-9335187, or email anazoneadventures@gmail.com."} WHERE q = ${"Where do trips start and how do I reach you?"}`;
      await mark("office-address-v1");
    }
  });
}

/** Ready-to-use client (schema created and seeded once per server process). */
export async function db(): Promise<Sql> {
  const sql = client();
  if (!g.__anazoneReady) g.__anazoneReady = init(sql).catch((e) => { g.__anazoneReady = undefined; throw e; });
  await g.__anazoneReady;
  return sql;
}

const rows = async <T>(q: string, params: postgres.ParameterOrJSON<never>[] = []) => (await (await db()).unsafe(q, params)) as unknown as T[];

// ---- reads ----
export const getTrips = (all = false) => rows<Trip>(`SELECT * FROM trips ${all ? "" : "WHERE published = 1"} ORDER BY sort, id`);
export const getTripById = async (id: number) => (await rows<Trip>("SELECT * FROM trips WHERE id = $1", [id]))[0];
export const getTrip = async (slug: string) => (await rows<Trip>("SELECT * FROM trips WHERE slug = $1 AND published = 1", [slug]))[0];
export const getPlaces = () => rows<Place>("SELECT * FROM places ORDER BY sort, id");
export const getGallery = () => rows<GalleryItem>("SELECT * FROM gallery ORDER BY sort, id");
export const getFaqs = () => rows<Faq>("SELECT * FROM faqs ORDER BY sort, id");
export const getReviews = (all = false) => rows<Review>(`SELECT * FROM reviews ${all ? "" : "WHERE approved = 1"} ORDER BY created_at DESC, id DESC`);
export const getInquiries = () => rows<Inquiry>("SELECT * FROM inquiries ORDER BY created_at DESC, id DESC");

// ---- writes ----
export async function addInquiry(i: Omit<Inquiry, "id" | "status" | "created_at">) {
  const sql = await db();
  const [r] = await sql`INSERT INTO inquiries (kind,name,phone,email,trip,people,dates,message)
    VALUES (${i.kind},${i.name},${i.phone},${i.email},${i.trip},${i.people},${i.dates},${i.message}) RETURNING id`;
  return Number(r.id);
}
export async function addReview(r: Pick<Review, "name" | "trip" | "stars" | "text">) {
  const sql = await db();
  const [x] = await sql`INSERT INTO reviews (name,trip,stars,text) VALUES (${r.name},${r.trip},${r.stars},${r.text}) RETURNING id`;
  return Number(x.id);
}
export const setInquiryStatus = async (id: number, status: string) => (await (await db())`UPDATE inquiries SET status = ${status} WHERE id = ${id}`).count;
export const deleteInquiry = async (id: number) => (await (await db())`DELETE FROM inquiries WHERE id = ${id}`).count;
export const setReviewApproved = async (id: number, approved: boolean) => (await (await db())`UPDATE reviews SET approved = ${approved ? 1 : 0} WHERE id = ${id}`).count;
export const deleteReview = async (id: number) => (await (await db())`DELETE FROM reviews WHERE id = ${id}`).count;
export type TripUpdate = {
  next_departure: string | null; published: boolean; description: string; blurb: string;
  price_pkr: number | null; departs: string; from_cities: string; location: string; highlights: string[];
};
export async function updateTrip(id: number, f: TripUpdate) {
  const sql = await db();
  return (await sql`UPDATE trips SET next_departure = ${f.next_departure}, published = ${f.published ? 1 : 0}, description = ${f.description},
    blurb = ${f.blurb}, price_pkr = ${f.price_pkr}, departs = ${f.departs}, from_cities = ${f.from_cities}, location = ${f.location},
    highlights = ${JSON.stringify(f.highlights)} WHERE id = ${id}`).count;
}

// ---- site settings ----
export async function getSettings(): Promise<SiteSettings> {
  const out: SiteSettings = { ...SITE_DEFAULTS };
  for (const r of await rows<{ key: string; value: string }>("SELECT key, value FROM settings"))
    if ((SETTING_KEYS as string[]).includes(r.key)) (out as Record<string, string>)[r.key] = r.value;
  return out;
}
export async function saveSettings(patch: Partial<SiteSettings>) {
  const sql = await db();
  await sql.begin(async (tx) => {
    for (const [k, v] of Object.entries(patch))
      await tx`INSERT INTO settings (key, value) VALUES (${k}, ${String(v)}) ON CONFLICT (key) DO UPDATE SET value = excluded.value`;
  });
}

// ---- videos ----
export const getVideos = (all = false) => rows<Video>(`SELECT * FROM videos ${all ? "" : "WHERE published = 1"} ORDER BY sort, id`);
