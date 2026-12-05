"use client";
import { useState } from "react";
import { greet, waLink } from "@/lib/data";
import { validateInquiry } from "@/lib/validate";
import { useSubmit } from "@/lib/submit";

export const GROUP = "School / college / university group";
export const PRIVATE = "Couples / private trip";
export const GENERAL = "General question";

const kindOf = (trip: string) => (trip === GROUP ? "group" : trip === PRIVATE ? "private" : trip === GENERAL ? "contact" : "quote");

type Props = { tripNames: string[]; defaultTrip?: string; compact?: boolean; submitLabel?: string };

// Saves the inquiry in the database, then offers WhatsApp with the same details ready to send.
export default function InquiryForm({ tripNames, defaultTrip, compact, submitLabel = "Send request" }: Props) {
  const options = [...tripNames, GROUP, PRIVATE, GENERAL];
  const [f, setF] = useState({ name: "", phone: "", email: "", trip: defaultTrip ?? options[0], people: "", dates: "", message: "", website: "" });
  const { loading, errors, error, done, submit, reset } = useSubmit();
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const kind = kindOf(f.trip);
  const waMsg =
    `${greet}${f.name ? `My name is ${f.name}. ` : ""}` +
    (kind === "contact" ? "I have a question." : `I would like a quote for: ${f.trip}.`) +
    `${f.people ? ` Group size: ${f.people}.` : ""}${f.dates ? ` Preferred dates: ${f.dates}.` : ""}${f.message ? ` ${f.message}` : ""}` +
    (kind === "contact" ? "" : " Please share the price and next departure.");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const data = { ...f, kind, trip: kind === "contact" ? "" : f.trip };
    await submit("/api/inquiries", data, validateInquiry(data).errors);
  }

  if (done)
    return (
      <div className="grid gap-3 p-1 text-center" role="status">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full text-2xl text-[#141613]" style={{ background: "var(--lime)", border: "1px solid var(--lime)" }}>&#10003;</div>
        <div className="h-sans text-lg font-semibold">Request received</div>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>Thank you{f.name ? `, ${f.name}` : ""}. Our team will contact you on {f.phone} the same day. For a faster reply, send it on WhatsApp too.</p>
        <a href={waLink(waMsg)} target="_blank" rel="noopener noreferrer" className="rounded-full py-3.5 text-[15px] font-bold text-[#141613]" style={{ background: "var(--lime)", border: "1px solid var(--lime)" }}>Continue on WhatsApp</a>
        <button type="button" onClick={() => { reset(); setF({ ...f, message: "" }); }} className="text-sm underline" style={{ color: "var(--muted)" }}>Send another request</button>
      </div>
    );

  const field = (k: string) => `field ${errors[k] ? "field-err" : ""}`;
  const err = (k: string) => (errors[k] ? <div className="err-msg" id={`${k}-err`}>{errors[k]}</div> : null);

  return (
    <form className="relative grid gap-2.5" onSubmit={onSubmit} noValidate>
      <div>
        <input className={field("name")} placeholder="Your name *" autoComplete="name" value={f.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby="name-err" />
        {err("name")}
      </div>
      <div className={compact ? "grid gap-2.5" : "grid gap-2.5 sm:grid-cols-2"}>
        <div>
          <input className={field("phone")} placeholder="Phone / WhatsApp *" type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} aria-invalid={!!errors.phone} aria-describedby="phone-err" />
          {err("phone")}
        </div>
        {!compact && (
          <div>
            <input className={field("email")} placeholder="Email (optional)" type="email" autoComplete="email" value={f.email} onChange={set("email")} aria-invalid={!!errors.email} />
            {err("email")}
          </div>
        )}
      </div>
      <select className="field" value={f.trip} onChange={set("trip")} aria-label="Trip">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      {kind !== "contact" && (
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <input className={field("people")} placeholder="People" inputMode="numeric" value={f.people} onChange={set("people")} aria-label="Group size" />
            {err("people")}
          </div>
          <input className="field" placeholder="Month / dates" value={f.dates} onChange={set("dates")} aria-label="Preferred dates" />
        </div>
      )}
      <div>
        <textarea className={field("message")} rows={compact ? 2 : 3} placeholder={kind === "contact" ? "Your message *" : "Anything else? (optional)"} value={f.message} onChange={set("message")} />
        {err("message")}
      </div>
      <div className="hp" aria-hidden="true">
        <label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} /></label>
      </div>
      {error && <div className="rounded-xl p-3 text-[13px]" role="alert" style={{ background: "rgba(27,67,50,.1)", color: "var(--accent)" }}>{error}</div>}
      <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 rounded-full py-3.5 text-[15px] font-bold text-[#141613]" style={{ background: "var(--lime)", border: "1px solid var(--lime)" }}>
        {loading ? <><span className="spinner" /> Sending...</> : submitLabel}
      </button>
    </form>
  );
}
