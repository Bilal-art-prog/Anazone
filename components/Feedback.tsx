"use client";
import { useState } from "react";
import { validateReview } from "@/lib/validate";
import { useSubmit } from "@/lib/submit";
import GuestVideoPlayer, { type PlayerVideo } from "@/components/GuestVideoPlayer";

const Star = ({ on }: { on: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={on ? "#f5a623" : "none"} stroke="#f5a623" strokeWidth="1.6"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.400 6.100 20.500l1.200-6.500L2.500 9.400l6.600-.9z" /></svg>
);

export type PublicReview = { id: number; name: string; trip: string; stars: number; text: string };

export default function Feedback({ reviews, tripNames, videos }: { reviews: PublicReview[]; tripNames: string[]; videos: PlayerVideo[] }) {
  const [stars, setStars] = useState(5);
  const [name, setName] = useState("");
  const [trip, setTrip] = useState(tripNames[0] ?? "Other trip");
  const [text, setText] = useState("");
  const [website, setWebsite] = useState("");
  const { loading, errors, error, done, submit, reset } = useSubmit();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const data = { name, trip, stars, text, website };
    if (await submit("/api/reviews", data, validateReview(data).errors)) { setText(""); }
  }

  return (
    <section id="feedback" data-reveal className="mx-auto max-w-[1240px] px-7 pt-32">
      <h2 className="h-sans text-[clamp(34px,4.6vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]">What our guests say</h2>
      <p className="mt-3 max-w-[520px] text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>Real words from real groups. Travelled with us? Tell us how it went.</p>
      <div className="fb-grid mt-9">
        {/* left: approved guest reviews (live from the database) */}
        <div className="fb-reviews">
          {reviews.length > 0 && (
            <div className="fb-summary">
              <span className="h-sans fb-avg">{(reviews.reduce((a, r) => a + r.stars, 0) / reviews.length).toFixed(1)}</span>
              <span>
                <span className="flex gap-0.5" aria-hidden="true">{[1, 2, 3, 4, 5].map((n) => <Star key={n} on={n <= Math.round(reviews.reduce((a, r) => a + r.stars, 0) / reviews.length)} />)}</span>
                <span className="text-[13px]" style={{ color: "var(--muted)" }}>{reviews.length} approved {reviews.length === 1 ? "review" : "reviews"}</span>
              </span>
            </div>
          )}
          {reviews.slice(0, 3).map((r) => (
            <figure key={r.id} className="fb-card">
              <div className="flex gap-0.5" aria-label={`${r.stars} out of 5 stars`}>{[1, 2, 3, 4, 5].map((n) => <Star key={n} on={n <= r.stars} />)}</div>
              <blockquote className="mt-3 text-[15px] leading-relaxed">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm"><b>{r.name}</b>{r.trip && <span style={{ color: "var(--muted)" }}> &middot; {r.trip}</span>}</figcaption>
            </figure>
          ))}
          {reviews.length === 0 && (
            <div className="fb-card fb-empty">
              <div className="fb-empty-ic" aria-hidden="true">&#9733;</div>
              <div className="h-sans text-xl font-semibold">Be the first to review</div>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>Travelled with Anazone? Share how it went. Your review appears here once our team has checked it.</p>
            </div>
          )}
        </div>

        {/* middle: guest video stories + channels (sources in lib/media.ts) */}
        <GuestVideoPlayer videos={videos} />

        <form className="fb-form lift relative grid content-start gap-3 rounded-[26px] p-6" style={{ background: "var(--card)", border: "1px solid var(--line)" }} onSubmit={onSubmit} noValidate>
          <h3 className="h-sans text-xl font-semibold">Share your feedback</h3>
          {done ? (
            <div className="grid gap-3 py-6 text-center" role="status">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full text-2xl text-[#141613]" style={{ background: "var(--lime)", border: "1px solid var(--lime)" }}>&#10003;</div>
              <div className="font-semibold">Thank you for your review!</div>
              <p className="text-sm" style={{ color: "var(--muted)" }}>It will appear on the website after our team approves it.</p>
              <button type="button" onClick={reset} className="text-sm underline" style={{ color: "var(--muted)" }}>Write another</button>
            </div>
          ) : (
            <>
              <div className="flex gap-1" role="radiogroup" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button type="button" key={n} onClick={() => setStars(n)} aria-label={`${n} stars`} aria-checked={n === stars} role="radio" className="btn3d rounded-full p-1.5"><Star on={n <= stars} /></button>
                ))}
              </div>
              <div>
                <input className={`field ${errors.name ? "field-err" : ""}`} placeholder="Your name *" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} />
                {errors.name && <div className="err-msg">{errors.name}</div>}
              </div>
              <select className="field" value={trip} onChange={(e) => setTrip(e.target.value)} aria-label="Trip">
                {tripNames.map((t) => <option key={t}>{t}</option>)}<option>Other trip</option>
              </select>
              <div>
                <textarea className={`field ${errors.text ? "field-err" : ""}`} rows={4} placeholder="How was your trip? *" value={text} onChange={(e) => setText(e.target.value)} aria-invalid={!!errors.text} />
                {errors.text && <div className="err-msg">{errors.text}</div>}
              </div>
              <div className="hp" aria-hidden="true"><input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></div>
              {error && <div className="rounded-xl p-3 text-[13px]" role="alert" style={{ background: "rgba(27,67,50,.1)", color: "var(--accent)" }}>{error}</div>}
              <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold text-[#141613]" style={{ background: "var(--lime)", border: "1px solid var(--lime)" }}>
                {loading ? <><span className="spinner" /> Sending...</> : "Submit review"}
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
