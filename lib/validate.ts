// Shared validation used by the API routes (server) and the forms (client).
export type Errors = Record<string, string>;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const PHONE_RE = /^\+?[0-9][0-9\s-]{6,18}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const INQUIRY_KINDS = ["quote", "group", "private", "contact"] as const;

export function validateInquiry(b: Record<string, unknown>) {
  const v = {
    kind: (INQUIRY_KINDS as readonly string[]).includes(b.kind as string) ? (b.kind as string) : "quote",
    name: clean(b.name, 80),
    phone: clean(b.phone, 25),
    email: clean(b.email, 120),
    trip: clean(b.trip, 120),
    people: clean(b.people, 10),
    dates: clean(b.dates, 80),
    message: clean(b.message, 2000),
  };
  const e: Errors = {};
  if (v.name.length < 2) e.name = "Please enter your name.";
  if (!PHONE_RE.test(v.phone)) e.phone = "Please enter a valid phone / WhatsApp number.";
  if (v.email && !EMAIL_RE.test(v.email)) e.email = "Please enter a valid email or leave it empty.";
  if (v.people && !/^\d{1,4}$/.test(v.people)) e.people = "Group size must be a number.";
  if (v.kind === "contact" && v.message.length < 5) e.message = "Please write your message.";
  return { value: v, errors: e, ok: Object.keys(e).length === 0 };
}

export function validateReview(b: Record<string, unknown>) {
  const stars = Number(b.stars);
  const v = { name: clean(b.name, 80), trip: clean(b.trip, 120), stars, text: clean(b.text, 1500) };
  const e: Errors = {};
  if (v.name.length < 2) e.name = "Please enter your name.";
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) e.stars = "Choose a rating from 1 to 5.";
  if (v.text.length < 10) e.text = "Please write at least a sentence (10+ characters).";
  return { value: v, errors: e, ok: Object.keys(e).length === 0 };
}
