import { getTripById, tripHighlights, updateTrip } from "@/lib/db";
import { body, fail, json, parseId, safe, unauthorized } from "@/lib/api";
import { revalidatePath } from "next/cache";

type Ctx = { params: { id: string } };
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export const PATCH = safe(async (req: Request, { params }: Ctx) => {
  const u = unauthorized();
  if (u) return u;
  const id = parseId(params.id);
  if (!id) return fail("Invalid id.");
  const b = await body(req);
  if (!b) return fail("Invalid request.");
  const cur = await getTripById(id);
  if (!cur) return fail("Not found.", 404);
  const has = (k: string) => Object.prototype.hasOwnProperty.call(b, k); // fields left out keep their current value

  const nd = has("next_departure") ? str(b.next_departure, 10) : cur.next_departure ?? "";
  if (nd && (!/^\d{4}-\d{2}-\d{2}$/.test(nd) || isNaN(Date.parse(nd))))
    return fail("Date must be YYYY-MM-DD.", 422, { next_departure: "Invalid date." });
  const blurb = has("blurb") ? str(b.blurb, 300) : cur.blurb;
  if (blurb.length < 3) return fail("Short description is required.", 422, { blurb: "Required." });

  // price: empty / null = "Price on request"; otherwise a whole number of PKR
  let price: number | null = has("price_pkr") ? null : cur.price_pkr;
  if (has("price_pkr") && b.price_pkr !== null && b.price_pkr !== "") {
    const n = Number(b.price_pkr);
    if (!Number.isInteger(n) || n < 0 || n > 10_000_000) return fail("Price must be a whole number of PKR.", 422, { price_pkr: "Invalid price." });
    price = n || null;
  }
  const highlights = Array.isArray(b.highlights)
    ? b.highlights.map((h) => str(h, 120)).filter(Boolean).slice(0, 12)
    : JSON.parse(cur.highlights || "[]").length ? tripHighlights(cur) : [];

  const changes = await updateTrip(id, {
    next_departure: nd || null,
    published: has("published") ? b.published !== false : !!cur.published,
    description: has("description") ? str(b.description, 5000) : cur.description,
    blurb,
    price_pkr: price,
    departs: has("departs") ? str(b.departs, 120) : cur.departs,
    from_cities: has("from_cities") ? str(b.from_cities, 160) : cur.from_cities,
    location: has("location") ? str(b.location, 80) : cur.location,
    highlights,
  });
  if (!changes) return fail("Not found.", 404);
  revalidatePath("/", "layout");
  return json({ ok: true });
});
