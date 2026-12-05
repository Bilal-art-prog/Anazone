"use client";
import { useCallback, useEffect, useState } from "react";
import { sendJson } from "@/lib/submit";
import type { Collection, Field } from "@/lib/adminSchema";
import MediaInput from "./MediaInput";

type Row = Record<string, unknown> & { id: number };
type Flash = (ok: boolean, text: string) => void;

// form value <-> stored value
const toForm = (f: Field, v: unknown) => {
  if (f.type === "lines") { try { return (JSON.parse(String(v || "[]")) as string[]).join("\n"); } catch { return ""; } }
  if (f.type === "checkbox") return !!v;
  return v == null ? "" : String(v);
};

export function FieldInput({ f, value, onChange, error }: { f: Field; value: unknown; onChange: (v: unknown) => void; error?: string }) {
  const id = `f-${f.key}`;
  const common = { id, className: `field ${error ? "field-err" : ""}` };
  let input: React.ReactNode;
  if (f.type === "checkbox") {
    return (
      <label className={`flex items-center gap-2 text-sm font-medium ${f.wide ? "sm:col-span-2" : ""}`}>
        <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[#141915]" /> {f.label}
      </label>
    );
  }
  if (f.type === "textarea" || f.type === "lines") input = <textarea {...common} rows={f.type === "lines" ? 5 : f.key === "description" ? 7 : 3} value={String(value)} onChange={(e) => onChange(e.target.value)} maxLength={f.type === "textarea" ? f.max : undefined} />;
  else if (f.type === "select") input = <select {...common} value={String(value)} onChange={(e) => onChange(e.target.value)}>{f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>;
  else if (f.type === "image" || f.type === "video") input = <MediaInput id={id} kind={f.type} value={String(value)} onChange={onChange} invalid={!!error} />;
  else input = <input {...common} type={f.type === "number" ? "text" : f.type === "date" ? "date" : "text"} inputMode={f.type === "number" ? "numeric" : undefined}
    value={String(value)} onChange={(e) => onChange(e.target.value)} placeholder={f.placeholder} maxLength={f.max} />;
  return (
    <div className={`grid content-start gap-1.5 ${f.wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={id} className="text-sm font-semibold">{f.label}{f.required && <span style={{ color: "#b4532a" }}> *</span>}</label>
      {input}
      {f.help && <span className="text-xs" style={{ color: "var(--muted)" }}>{f.help}</span>}
      {error && <span className="err-msg">{error}</span>}
    </div>
  );
}

function Editor({ c, row, onDone, onCancel, flash }: { c: Collection; row: Row | null; onDone: () => void; onCancel: () => void; flash: Flash }) {
  const start = row ?? (c.defaults as Row);
  const [v, setV] = useState<Record<string, unknown>>(() => Object.fromEntries(c.fields.map((f) => [f.key, toForm(f, start[f.key])])));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const r = await sendJson(row ? `/api/admin/items/${c.table}/${row.id}` : `/api/admin/items/${c.table}`, v, row ? "PATCH" : "POST");
    setBusy(false);
    setErrors(r.errors ?? {});
    if (!r.ok) return flash(false, r.error ?? "Could not save.");
    flash(true, `${c.singular[0].toUpperCase() + c.singular.slice(1)} saved. Live on the website now.`);
    onDone();
  }

  return (
    <form onSubmit={save} className="adm-editor" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        {c.fields.map((f) => <FieldInput key={f.key} f={f} value={v[f.key]} error={errors[f.key]} onChange={(x) => setV((p) => ({ ...p, [f.key]: x }))} />)}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button className="adm-btn adm-primary" disabled={busy}>{busy ? "Saving…" : row ? "Save changes" : `Add ${c.singular}`}</button>
        <button type="button" className="adm-btn" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

export default function AdminCollection({ c, flash, onChange }: { c: Collection; flash: Flash; onChange?: () => void }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [editing, setEditing] = useState<number | "new" | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const r = await fetch(`/api/admin/items/${c.table}`, { cache: "no-store" });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { flash(false, j.error ?? "Could not load."); setRows([]); return; }
    setRows(j.rows);
  }, [c.table, flash]);
  useEffect(() => { setRows(null); setEditing(null); load(); }, [load]);

  const done = () => { setEditing(null); load(); onChange?.(); };
  async function remove(r: Row) {
    if (!confirm(`Delete this ${c.singular}: "${String(r[c.titleKey] ?? "")}"? This cannot be undone.`)) return;
    const res = await sendJson(`/api/admin/items/${c.table}/${r.id}`, undefined, "DELETE");
    if (!res.ok) return flash(false, res.error ?? "Could not delete.");
    flash(true, "Deleted."); load(); onChange?.();
  }
  async function move(i: number, dir: -1 | 1) {
    if (!rows) return;
    const j = i + dir; if (j < 0 || j >= rows.length) return;
    const next = rows.slice(); [next[i], next[j]] = [next[j], next[i]];
    setRows(next); setBusy(true);
    const res = await sendJson(`/api/admin/items/${c.table}/reorder`, { ids: next.map((r) => r.id) });
    setBusy(false);
    if (!res.ok) { flash(false, res.error ?? "Could not reorder."); load(); }
  }
  const thumb = (r: Row) => String(r.img || r.poster || (c.table === "videos" && r.kind === "youtube" ? `https://i.ytimg.com/vi/${r.src}/default.jpg` : "") || "");

  return (
    <section className="mt-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="h-sans text-xl font-semibold">{c.label} {rows && <span className="text-sm font-medium" style={{ color: "var(--muted)" }}>({rows.length})</span>}</h2>
        {editing !== "new" && <button className="adm-btn adm-primary" onClick={() => setEditing("new")}>+ Add {c.singular}</button>}
      </div>
      {editing === "new" && <div className="adm-card mb-3"><Editor c={c} row={null} onDone={done} onCancel={() => setEditing(null)} flash={flash} /></div>}
      {rows === null && <p className="adm-card text-center" style={{ color: "var(--muted)" }}>Loading…</p>}
      {rows?.length === 0 && editing !== "new" && <p className="adm-card text-center" style={{ color: "var(--muted)" }}>Nothing here yet. Use &ldquo;Add {c.singular}&rdquo;.</p>}
      <div className="grid gap-3">
        {rows?.map((r, i) => (
          <article key={r.id} className="adm-card">
            <div className="flex flex-wrap items-center gap-3">
              {thumb(r) ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={thumb(r)} alt="" className="h-12 w-16 shrink-0 rounded-lg object-cover" style={{ background: "var(--soft)" }} />
              ) : null}
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold">{String(r[c.titleKey] ?? "")}</div>
                {c.subtitle && <div className="truncate text-sm" style={{ color: "var(--muted)" }}>{c.subtitle(r)}</div>}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {c.sortable && <>
                  <button className="adm-icon" onClick={() => move(i, -1)} disabled={busy || i === 0} aria-label="Move up">&uarr;</button>
                  <button className="adm-icon" onClick={() => move(i, 1)} disabled={busy || i === (rows.length - 1)} aria-label="Move down">&darr;</button>
                </>}
                <button className="adm-btn" onClick={() => setEditing(editing === r.id ? null : r.id)} aria-expanded={editing === r.id}>{editing === r.id ? "Close" : "Edit"}</button>
                <button className="adm-btn adm-danger" onClick={() => remove(r)}>Delete</button>
              </div>
            </div>
            {editing === r.id && <Editor c={c} row={r} onDone={done} onCancel={() => setEditing(null)} flash={flash} />}
          </article>
        ))}
      </div>
    </section>
  );
}
