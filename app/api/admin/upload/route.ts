import crypto from "crypto";
import { fail, json, safe, unauthorized } from "@/lib/api";
import { saveUpload, UPLOAD_TYPES } from "@/lib/uploads";

export const dynamic = "force-dynamic";

// Admin-only file upload (photos and short .mp4). Stored in Postgres and served by /api/uploads/<name>.
export const POST = safe(async (req: Request) => {
  const u = unauthorized(); if (u) return u;
  let form: FormData;
  try { form = await req.formData(); } catch { return fail("Send the file as multipart form data (max 4 MB)."); }
  const file = form.get("file");
  if (!(file instanceof File)) return fail("No file received.");
  const t = UPLOAD_TYPES[file.type];
  if (!t) return fail("Only JPG, PNG, WebP, AVIF, GIF images or MP4 videos.", 415);
  if (file.size > t.max) return fail(`File too large (max ${Math.round(t.max / 1024 / 1024)} MB). For longer videos, upload to YouTube and paste the link.`, 413);
  const name = `${Date.now().toString(36)}-${crypto.randomBytes(6).toString("hex")}.${t.ext}`;
  await saveUpload(name, file.type, Buffer.from(await file.arrayBuffer()));
  return json({ ok: true, url: `/api/uploads/${name}` }, 201);
});
