// One-time copy of the old SQLite database (data/anazone.db) into Postgres (DATABASE_URL).
// Usage: node scripts/sqlite-to-postgres.mjs   (refuses to run if Postgres already has trips)
import fs from "fs";
import Database from "better-sqlite3";
import postgres from "postgres";

const env = Object.fromEntries(fs.readFileSync(".env.local", "utf8").split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()]));
const url = process.env.DATABASE_URL || env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL missing");

// schema: same DDL as lib/db.ts
const src = fs.readFileSync("lib/db.ts", "utf8");
const NOW = src.match(/const NOW = "(.*)";/)[1];
const ddl = src.match(/await sql\.unsafe\(`([\s\S]*?)`\);/)[1].replaceAll("${NOW}", NOW);

const lite = new Database("data/anazone.db", { readonly: true });
const sql = postgres(url, { prepare: false, ssl: "require", max: 1 });
await sql.unsafe(ddl);
if ((await sql`SELECT COUNT(*)::int c FROM trips`)[0].c > 0) { console.log("Postgres already has data. Nothing copied."); process.exit(0); }

const tables = ["trips", "places", "gallery", "faqs", "reviews", "inquiries", "settings", "videos", "meta"];
await sql.begin(async (tx) => {
  for (const t of tables) {
    const rows = lite.prepare(`SELECT * FROM ${t}`).all();
    for (const r of rows) {
      const cols = Object.keys(r);
      await tx.unsafe(`INSERT INTO ${t} (${cols.join(",")}) VALUES (${cols.map((_, i) => "$" + (i + 1)).join(",")})`, cols.map((c) => r[c]));
    }
    if (t !== "settings" && t !== "meta") await tx.unsafe(`SELECT setval(pg_get_serial_sequence('${t}','id'), GREATEST((SELECT COALESCE(MAX(id),0) FROM ${t}),1), (SELECT COUNT(*) > 0 FROM ${t}))`);
    console.log(t.padEnd(10), rows.length);
  }
  await tx`INSERT INTO meta (key, value) VALUES ('seed-v1', now()::text) ON CONFLICT (key) DO NOTHING`;
});
await sql.end();
console.log("Copied.");
