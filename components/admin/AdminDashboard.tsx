"use client";
import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { sendJson } from "@/lib/submit";
import BackButton from "@/components/BackButton";
import type { Inquiry, Review, Trip } from "@/lib/db";
import { COLLECTIONS } from "@/lib/adminSchema";
import AdminCollection from "./AdminCollection";
import AdminSettings from "./AdminSettings";

const TABS = [
  ["inquiries", "Inquiries"], ["trips", "Trips & pricing"], ["places", "Destinations"], ["gallery", "Gallery"],
  ["videos", "Videos"], ["reviews", "Reviews"], ["faqs", "FAQs"], ["hero", "Hero & brand"], ["contact", "Contact & social"],
] as const;
type Tab = (typeof TABS)[number][0];

const STATUSES = ["new", "contacted", "confirmed", "closed"];
const statusColor: Record<string, string> = { new: "#d4261f", contacted: "#e08a00", confirmed: "#25a244", closed: "#7a8199" };
const card = { background: "var(--card)", border: "1px solid var(--line)" };
const waNum = (p: string) => { const d = p.replace(/\D/g, ""); return d.startsWith("0") ? "92" + d.slice(1) : d; };

type Props = { inquiries: Inquiry[]; reviews: Review[]; trips: Trip[] };

export default function AdminDashboard(props: Props) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("inquiries");
  const [inq, setInq] = useState(props.inquiries);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");

  const flash = useCallback((ok: boolean, text: string) => { setMsg({ ok, text }); setTimeout(() => setMsg(null), 3500); }, []);
  async function call(key: string, url: string, method: string, data?: unknown) {
    setBusy(key);
    const r = await sendJson(url, data, method);
    setBusy(null);
    if (!r.ok) { flash(false, r.error ?? "Failed."); if (r.error === "Not signed in.") router.refresh(); }
    return r.ok;
  }

  const setStatus = async (i: Inquiry, status: string) => {
    if (await call("i" + i.id, `/api/inquiries/${i.id}`, "PATCH", { status })) { setInq(inq.map((x) => (x.id === i.id ? { ...x, status } : x))); flash(true, "Status updated."); }
  };
  const delInq = async (i: Inquiry) => {
    if (!confirm(`Delete inquiry from ${i.name}?`)) return;
    if (await call("i" + i.id, `/api/inquiries/${i.id}`, "DELETE")) { setInq(inq.filter((x) => x.id !== i.id)); flash(true, "Inquiry deleted."); }
  };
  const logout = async () => { await sendJson("/api/admin/logout", {}); router.refresh(); };

  const shown = filter === "all" ? inq : inq.filter((i) => i.status === filter);
  const newCount = inq.filter((i) => i.status === "new").length;
  const pending = props.reviews.filter((r) => !r.approved).length;

  return (
    <main className="mx-auto max-w-[1240px] px-5 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BackButton />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" className="h-10 w-auto" style={{ filter: "var(--logof)" }} />
          <h1 className="h-sans text-2xl font-semibold">Admin</h1>
        </div>
        <div className="flex gap-2">
          <a href="/" className="adm-btn adm-primary">&larr; Back to website</a>
          <button onClick={logout} className="adm-btn">Sign out</button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        {[["Inquiries", inq.length, `${newCount} new`], ["Reviews", props.reviews.length, `${pending} waiting for approval`], ["Trips", props.trips.length, `${props.trips.filter((t) => t.published).length} live`]].map(([a, b, c]) => (
          <div key={a as string} className="rounded-2xl p-4" style={card}><div className="text-xs" style={{ color: "var(--muted)" }}>{a}</div><div className="h-sans text-2xl font-semibold">{b}</div><div className="text-xs" style={{ color: "var(--muted)" }}>{c}</div></div>
        ))}
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto" role="tablist">
        {TABS.map(([t, label]) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`adm-tab ${tab === t ? "on" : ""}`}>{label}</button>
        ))}
      </div>

      {msg && <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-xl" role="status" style={{ background: msg.ok ? "#25a244" : "#d4261f" }}>{msg.text}</div>}

      {tab === "inquiries" && (
        <section className="mt-5">
          <div className="mb-4 flex flex-wrap gap-2 text-sm">
            {["all", ...STATUSES].map((s) => (
              <button key={s} onClick={() => setFilter(s)} className="rounded-full px-3.5 py-1.5 capitalize" style={filter === s ? { background: "var(--accent)", color: "#fff" } : { border: "1px solid var(--line)" }}>{s}</button>
            ))}
          </div>
          {shown.length === 0 && <p className="rounded-2xl p-8 text-center" style={{ ...card, color: "var(--muted)" }}>No inquiries yet.</p>}
          <div className="grid gap-3">
            {shown.map((i) => (
              <article key={i.id} className="rounded-2xl p-5" style={card}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <b className="text-[17px]">{i.name}</b>
                      <span className="rounded-full px-2.5 py-0.5 text-xs font-semibold text-white" style={{ background: statusColor[i.status] ?? "#777" }}>{i.status}</span>
                      <span className="rounded-full px-2.5 py-0.5 text-xs" style={{ border: "1px solid var(--line)" }}>{i.kind}</span>
                    </div>
                    <div className="mt-1 text-sm" style={{ color: "var(--muted)" }}>#{i.id} · {new Date(i.created_at.replace(" ", "T") + "Z").toLocaleString("en-GB")}</div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <select className="field !w-auto !py-2 text-sm" value={i.status} disabled={busy === "i" + i.id} onChange={(e) => setStatus(i, e.target.value)} aria-label="Status">
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                    <a href={`https://wa.me/${waNum(i.phone)}`} target="_blank" rel="noopener noreferrer" className="rounded-full px-4 py-2 text-sm font-semibold text-white" style={{ background: "#25a244" }}>WhatsApp</a>
                    <button onClick={() => delInq(i)} disabled={busy === "i" + i.id} className="rounded-full px-4 py-2 text-sm" style={{ border: "1px solid var(--line)" }}>Delete</button>
                  </div>
                </div>
                <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2 lg:grid-cols-4">
                  <div><dt className="inline" style={{ color: "var(--muted)" }}>Phone: </dt><dd className="inline"><a href={`tel:${i.phone}`}>{i.phone}</a></dd></div>
                  {i.email && <div><dt className="inline" style={{ color: "var(--muted)" }}>Email: </dt><dd className="inline"><a href={`mailto:${i.email}`}>{i.email}</a></dd></div>}
                  {i.trip && <div><dt className="inline" style={{ color: "var(--muted)" }}>Trip: </dt><dd className="inline">{i.trip}</dd></div>}
                  {i.people && <div><dt className="inline" style={{ color: "var(--muted)" }}>People: </dt><dd className="inline">{i.people}</dd></div>}
                  {i.dates && <div><dt className="inline" style={{ color: "var(--muted)" }}>Dates: </dt><dd className="inline">{i.dates}</dd></div>}
                </dl>
                {i.message && <p className="mt-3 whitespace-pre-line rounded-xl p-3 text-sm" style={{ background: "var(--soft)" }}>{i.message}</p>}
              </article>
            ))}
          </div>
        </section>
      )}

      {(tab === "trips" || tab === "places" || tab === "gallery" || tab === "videos" || tab === "reviews" || tab === "faqs") && (
        <AdminCollection key={tab} c={COLLECTIONS[tab]} flash={flash} onChange={() => router.refresh()} />
      )}
      {tab === "hero" && <AdminSettings key="hero" groups={["Hero", "Group & private trip cards"]} flash={flash} />}
      {tab === "contact" && <AdminSettings key="contact" groups={["Contact", "Social links (empty = hidden)"]} flash={flash} />}
    </main>
  );
}

