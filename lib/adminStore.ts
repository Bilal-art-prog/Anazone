import "server-only";
import { db } from "@/lib/db";
import { COLLECTIONS, SETTINGS_GROUPS, type Collection, type Field } from "@/lib/adminSchema";
import { slugify } from "@/lib/data";

export class InputError extends Error {
  constructor(public errors: Record<string, string>) { super("Please fix the highlighted fields."); }
}

export const collection = (t: string): Collection | null => (t in COLLECTIONS ? COLLECTIONS[t as Collection["table"]] : null);

const URLISH = /^(\/[^\s]*|https?:\/\/[^\s]+)$/i;

// Validate one field. Returns the value to store.
function clean(f: Field, raw: unknown, errors: Record<string, string>): unknown {
  const req = (empty: boolean) => { if (empty && f.required) errors[f.key] = `${f.label} is required.`; };
  switch (f.type) {
    case "checkbox": return raw === true || raw === 1 || raw === "1" || raw === "true" ? 1 : 0;
    case "number": {
      if (raw === "" || raw === null || raw === undefined) { req(true); return null; }
      const n = Number(String(raw).replace(/,/g, ""));
      if (!Number.isInteger(n) || (f.min !== undefined && n < f.min) || (f.maxNum !== undefined && n > f.maxNum)) errors[f.key] = `${f.label} must be a whole number${f.min !== undefined ? ` from ${f.min}` : ""}${f.maxNum !== undefined ? ` to ${f.maxNum}` : ""}.`;
      return n;
    }
    case "date": {
      const s = typeof raw === "string" ? raw.trim() : "";
      if (!s) { req(true); return null; }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || isNaN(Date.parse(s))) errors[f.key] = "Use a valid date.";
      return s;
    }
    case "lines": {
      const arr = Array.isArray(raw) ? raw : typeof raw === "string" ? raw.split("\n") : [];
      const items = arr.map((x) => String(x).trim().slice(0, f.max ?? 200)).filter(Boolean).slice(0, 20);
      req(items.length === 0);
      return JSON.stringify(items);
    }
    case "select": {
      const s = String(raw ?? "");
      if (!f.options?.some((o) => o.value === s)) errors[f.key] = `Choose a ${f.label.toLowerCase()}.`;
      return s;
    }
    default: {
      const s = typeof raw === "string" ? raw.trim().slice(0, f.max ?? 500) : raw == null ? "" : String(raw).trim().slice(0, f.max ?? 500);
      req(!s);
      if ((f.type === "image" || f.type === "video") && s && !URLISH.test(s) && !(f.key === "src")) errors[f.key] = "Use a link starting with https:// or a /path.";
      return s;
    }
  }
}

// ---- video links: accept share links / full URLs and store what the player needs ----
async function resolveRedirect(url: string) {
  try {
    const r = await fetch(url, { redirect: "manual", headers: { "User-Agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(8000) });
    const loc = r.headers.get("location");
    return loc ? new URL(loc, url).toString() : url;
  } catch { return url; }
}
const stripQuery = (u: string) => { try { const x = new URL(u); return `${x.origin}${x.pathname}`; } catch { return u; } };

export async function normalizeVideo(kind: string, src: string): Promise<{ src?: string; error?: string }> {
  const s = src.trim();
  if (kind === "youtube") {
    const m = s.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([A-Za-z0-9_-]{11})/) ?? s.match(/^([A-Za-z0-9_-]{11})$/);
    return m ? { src: m[1] } : { error: "Paste a YouTube link (watch, youtu.be or shorts) or an 11-character video ID." };
  }
  if (kind === "mp4") return URLISH.test(s) ? { src: s } : { error: "Upload an .mp4 or use a link starting with https:// or /." };
  if (!/^https:\/\//i.test(s)) return { error: "Paste the full https:// link." };
  let u = s;
  if (kind === "facebook") {
    if (/facebook\.com\/share\/|fb\.watch\//i.test(u)) u = await resolveRedirect(u);
    if (!/^https:\/\/(www\.|m\.|web\.)?facebook\.com\//i.test(u)) return { error: "That is not a Facebook link." };
    return { src: stripQuery(u) };
  }
  if (kind === "instagram") {
    return /^https:\/\/(www\.)?instagram\.com\/(reel|reels|p|tv)\/[A-Za-z0-9_-]+/i.test(u) ? { src: stripQuery(u) } : { error: "Paste an Instagram reel or post link." };
  }
  if (kind === "tiktok") {
    if (/vm\.tiktok\.com|tiktok\.com\/t\//i.test(u)) u = await resolveRedirect(u);
    return /tiktok\.com\/@[^/]+\/video\/\d+/i.test(u) ? { src: stripQuery(u) } : { error: "Paste a TikTok video link (…/video/123…)." };
  }
  return { error: "Unknown video type." };
}

// ---- CRUD ----
export async function listRows(c: Collection) {
  const order = c.table === "reviews" ? "created_at DESC, id DESC" : "sort, id";
  return (await db()).unsafe(`SELECT * FROM ${c.table} ORDER BY ${order}`);
}

export async function validateRow(c: Collection, body: Record<string, unknown>, partial: boolean, currentId?: number) {
  const errors: Record<string, string> = {};
  const out: Record<string, unknown> = {};
  for (const f of c.fields) {
    if (partial && !(f.key in body)) continue;
    out[f.key] = clean(f, body[f.key], errors);
  }
  if (c.table === "trips") {
    if ("slug" in out || !partial) {
      let slug = String(out.slug || "") || slugify(String(out.name ?? body.name ?? ""));
      slug = slugify(slug);
      if (!slug) errors.slug = "Give the trip a title.";
      // unique
      let n = 2; const base = slug;
      const sql = await db();
      while (slug && (await sql`SELECT id FROM trips WHERE slug = ${slug} AND id != ${currentId ?? -1}`).length) slug = `${base}-${n++}`;
      out.slug = slug;
    }
  }
  if (c.table === "videos" && ("src" in out || "kind" in out) && !errors.src) {
    const cur = currentId ? ((await (await db())`SELECT kind, src FROM videos WHERE id = ${currentId}`)[0] as { kind: string; src: string } | undefined) : undefined;
    const kind = String(out.kind ?? cur?.kind ?? "");
    const src = String(out.src ?? cur?.src ?? "");
    const r = await normalizeVideo(kind, src);
    if (r.error) errors.src = r.error; else out.src = r.src;
  }
  if (Object.keys(errors).length) throw new InputError(errors);
  return out;
}

const GRADIENTS = ["linear-gradient(160deg,#7FA6BF,#1E3550)", "linear-gradient(160deg,#9FC59A,#2F5B3E)", "linear-gradient(160deg,#E7B48A,#7A3C2B)", "linear-gradient(160deg,#8FD0C9,#1E5B66)"];

// table and column names come from the fixed schema in adminSchema.ts, never from the request
type Val = string | number | null;
export async function insertRow(c: Collection, v: Record<string, unknown>) {
  const sql = await db();
  const row: Record<string, unknown> = { ...v };
  if (c.sortable) row.sort = ((await sql.unsafe(`SELECT MAX(sort) m FROM ${c.table}`))[0].m ?? -1) + 1;
  if (c.table === "trips" || c.table === "places") row.g = GRADIENTS[Math.floor(Math.random() * GRADIENTS.length)];
  if (c.table === "trips" && row.img === undefined) row.img = "";
  const cols = Object.keys(row);
  const r = await sql.unsafe(`INSERT INTO ${c.table} (${cols.join(",")}) VALUES (${cols.map((_, i) => "$" + (i + 1)).join(",")}) RETURNING id`, cols.map((k) => row[k] as Val));
  return Number(r[0].id);
}

export async function updateRow(c: Collection, id: number, v: Record<string, unknown>) {
  const cols = Object.keys(v);
  if (!cols.length) return 1;
  const sql = await db();
  return (await sql.unsafe(`UPDATE ${c.table} SET ${cols.map((k, i) => `${k} = $${i + 1}`).join(", ")} WHERE id = $${cols.length + 1}`, [...cols.map((k) => v[k] as Val), id])).count;
}

export const deleteRow = async (c: Collection, id: number) => (await (await db()).unsafe(`DELETE FROM ${c.table} WHERE id = $1`, [id])).count;

export async function reorder(c: Collection, ids: number[]) {
  const sql = await db();
  await sql.begin(async (tx) => { for (const [i, id] of ids.entries()) await tx.unsafe(`UPDATE ${c.table} SET sort = $1 WHERE id = $2`, [i, id]); });
}

// ---- settings ----
export function validateSettings(body: Record<string, unknown>) {
  const errors: Record<string, string> = {};
  const out: Record<string, string> = {};
  for (const g of SETTINGS_GROUPS) for (const f of g.fields) {
    if (!(f.key in body)) continue;
    const v = clean(f, body[f.key], errors);
    out[f.key] = v == null ? "" : String(v);
  }
  if (out.whatsapp !== undefined && !/^\d{10,15}$/.test(out.whatsapp.replace(/\D/g, ""))) errors.whatsapp = "Use the international number, e.g. 923149335187.";
  else if (out.whatsapp !== undefined) out.whatsapp = out.whatsapp.replace(/\D/g, "");
  if (out.email !== undefined && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(out.email)) errors.email = "Use a valid email.";
  for (const k of ["instagram", "youtube", "tiktok", "facebook"]) if (out[k] && !/^https:\/\//i.test(out[k])) errors[k] = "Use a full https:// link.";
  if (out.heroHeadline !== undefined && !out.heroHeadline.split("\n").some((l) => l.trim())) errors.heroHeadline = "Headline is required.";
  if (Object.keys(errors).length) throw new InputError(errors);
  return out;
}
