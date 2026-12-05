import { addInquiry, getInquiries } from "@/lib/db";
import { validateInquiry } from "@/lib/validate";
import { body, fail, json, safe, unauthorized } from "@/lib/api";
import { clientIp, rateLimited } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const POST = safe(async (req: Request) => {
  const b = await body(req);
  if (!b) return fail("Invalid request.");
  if (b.website) return json({ ok: true, id: 0 }, 201); // honeypot: silently drop bots
  if (rateLimited("inq:" + clientIp(req))) return fail("Too many requests. Please wait a few minutes or message us on WhatsApp.", 429);
  const { value, errors, ok } = validateInquiry(b);
  if (!ok) return fail("Please fix the highlighted fields.", 422, errors);
  const id = await addInquiry(value);
  return json({ ok: true, id }, 201);
});

export const GET = safe(async () => unauthorized() ?? json({ ok: true, inquiries: await getInquiries() }));
