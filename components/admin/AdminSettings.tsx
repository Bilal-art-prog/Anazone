"use client";
import { useEffect, useState } from "react";
import { sendJson } from "@/lib/submit";
import { SETTINGS_GROUPS } from "@/lib/adminSchema";
import { FieldInput } from "./AdminCollection";

// Edits one or more groups of site settings (hero, contact, social...).
export default function AdminSettings({ groups, flash }: { groups: string[]; flash: (ok: boolean, t: string) => void }) {
  const [v, setV] = useState<Record<string, string> | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const shown = SETTINGS_GROUPS.filter((g) => groups.includes(g.title));

  useEffect(() => {
    fetch("/api/admin/settings", { cache: "no-store" }).then((r) => r.json()).then((j) => setV(j.settings ?? {})).catch(() => setV({}));
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!v) return;
    const keys = shown.flatMap((g) => g.fields.map((f) => f.key));
    setBusy(true);
    const r = await sendJson("/api/admin/settings", Object.fromEntries(keys.map((k) => [k, v[k] ?? ""])), "PUT");
    setBusy(false);
    setErrors(r.errors ?? {});
    flash(r.ok, r.ok ? "Saved. Live on the website now." : r.error ?? "Could not save.");
  }

  if (!v) return <p className="adm-card mt-5 text-center" style={{ color: "var(--muted)" }}>Loading…</p>;
  return (
    <form onSubmit={save} className="mt-5 grid gap-4" noValidate>
      {shown.map((g) => (
        <fieldset key={g.title} className="adm-card">
          <legend className="h-sans px-1 text-lg font-semibold">{g.title}</legend>
          <div className="mt-2 grid gap-4 sm:grid-cols-2">
            {g.fields.map((f) => <FieldInput key={f.key} f={f} value={v[f.key] ?? ""} error={errors[f.key]} onChange={(x) => setV((p) => ({ ...p!, [f.key]: String(x) }))} />)}
          </div>
        </fieldset>
      ))}
      <div><button className="adm-btn adm-primary" disabled={busy}>{busy ? "Saving…" : "Save settings"}</button></div>
    </form>
  );
}
