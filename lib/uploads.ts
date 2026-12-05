import "server-only";
import { db } from "@/lib/db";

// Admin uploads are stored in Postgres (table `uploads`), so they work on serverless hosts like Vercel,
// where the disk is read-only. Vercel caps a request body at 4.5 MB, hence the 4 MB limit:
// longer videos go on YouTube/Facebook/Instagram/TikTok and are added by link.
const MB = 1024 * 1024;
export const UPLOAD_MAX = 4 * MB;
export const UPLOAD_TYPES: Record<string, { ext: string; max: number }> = {
  "image/jpeg": { ext: "jpg", max: UPLOAD_MAX },
  "image/png": { ext: "png", max: UPLOAD_MAX },
  "image/webp": { ext: "webp", max: UPLOAD_MAX },
  "image/avif": { ext: "avif", max: UPLOAD_MAX },
  "image/gif": { ext: "gif", max: UPLOAD_MAX },
  "video/mp4": { ext: "mp4", max: UPLOAD_MAX },
};
export const MIME_BY_EXT: Record<string, string> = Object.fromEntries(Object.entries(UPLOAD_TYPES).map(([m, t]) => [t.ext, m]));

let ready: Promise<unknown> | undefined;
async function sql() {
  const s = await db();
  ready ??= s.unsafe(`CREATE TABLE IF NOT EXISTS uploads (
      name TEXT PRIMARY KEY, type TEXT NOT NULL, size INTEGER NOT NULL, data BYTEA NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
    ALTER TABLE uploads ENABLE ROW LEVEL SECURITY;`).catch((e) => { ready = undefined; throw e; });
  await ready;
  return s;
}

export async function saveUpload(name: string, type: string, data: Buffer) {
  const s = await sql();
  await s`INSERT INTO uploads (name, type, size, data) VALUES (${name}, ${type}, ${data.length}, ${data})`;
}

export async function uploadSize(name: string): Promise<number | null> {
  const s = await sql();
  const [r] = await s`SELECT size FROM uploads WHERE name = ${name}`;
  return r ? Number(r.size) : null;
}

/** Bytes [start, end] inclusive (whole file when omitted). */
export async function readUpload(name: string, start = 0, end?: number): Promise<Uint8Array | null> {
  const s = await sql();
  const [r] = end === undefined
    ? await s`SELECT data FROM uploads WHERE name = ${name}`
    : await s`SELECT substring(data FROM ${start + 1}::int FOR ${end - start + 1}::int) AS data FROM uploads WHERE name = ${name}`;
  return r ? new Uint8Array(r.data as Uint8Array) : null;
}
