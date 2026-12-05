"use client";
import { useRef, useState } from "react";

// Text input for an image / video link, with an "Upload" button and a small preview.
export default function MediaInput({ value, onChange, kind, invalid, id }: { value: string; onChange: (v: string) => void; kind: "image" | "video"; invalid?: boolean; id?: string }) {
  const file = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const isVideoFile = /\.mp4($|\?)/i.test(value);

  async function upload(f: File) {
    setErr("");
    if (f.size > 4 * 1024 * 1024) { // hosting limit (Vercel 4.5 MB per request)
      setErr(kind === "video" ? "Max 4 MB. For longer videos, upload to YouTube and paste the link." : "Max 4 MB. Please compress the photo (e.g. squoosh.app) and try again.");
      if (file.current) file.current.value = "";
      return;
    }
    setBusy(true);
    const fd = new FormData(); fd.append("file", f);
    try {
      const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) setErr(j.error || "Upload failed."); else onChange(j.url);
    } catch { setErr("Upload failed. Check your connection."); }
    setBusy(false);
    if (file.current) file.current.value = "";
  }

  return (
    <div className="grid gap-2">
      <div className="flex gap-2">
        <input id={id} className={`field ${invalid ? "field-err" : ""}`} value={value} onChange={(e) => onChange(e.target.value)}
          placeholder={kind === "image" ? "/img/... or https://... or upload" : "Link, or upload an .mp4"} />
        <button type="button" className="adm-btn shrink-0" onClick={() => file.current?.click()} disabled={busy}>{busy ? "Uploading…" : "Upload"}</button>
        <input ref={file} type="file" hidden accept={kind === "image" ? "image/jpeg,image/png,image/webp,image/avif,image/gif" : "video/mp4"}
          onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
      </div>
      {err && <div className="err-msg">{err}</div>}
      {value && kind === "image" && /^(\/|https?:)/.test(value) && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="h-20 w-32 rounded-lg object-cover" style={{ border: "1px solid var(--line)" }} />
      )}
      {value && isVideoFile && <video src={value} className="h-28 rounded-lg" muted controls preload="metadata" />}
    </div>
  );
}
