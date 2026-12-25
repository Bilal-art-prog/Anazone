"use client";
import { useEffect, useRef, useState } from "react";

// Hover (desktop) previews the video muted; click opens it with sound and controls; tap does the same on phones.
// Nothing from YouTube loads until the visitor hovers or taps, so the page stays fast.
const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";
type Mode = "idle" | "hover" | "full";

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const Play = () => (
  <svg width="22" height="22" viewBox="0 0 24 24"><path d="M7 4 L20 12 L7 20Z" fill="#fff" /></svg>
);

export default function YouTubeLite({ id, title }: { id: string; title: string }) {
  const [mode, setMode] = useState<Mode>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const enter = () => {
    if (mode === "full") return;
    timer.current = setTimeout(() => setMode("hover"), 280); // small delay so a quick pass does not load video
  };
  const leave = () => {
    if (timer.current) clearTimeout(timer.current);
    setMode((m) => (m === "hover" ? "idle" : m));
  };

  const hoverSrc = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&modestbranding=1&rel=0&playsinline=1`;
  const fullSrc = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;

  return (
    <div className="w-[78vw] max-w-[380px] shrink-0 snap-start sm:w-[340px]">
      <div
        onPointerEnter={(e) => e.pointerType === "mouse" && enter()}
        onPointerLeave={(e) => e.pointerType === "mouse" && leave()}
        className="tilt group relative aspect-video overflow-hidden rounded-[22px] bg-black"
      >
        {PREVIEW ? (
          // The design preview cannot embed YouTube, so it shows the hover effect only. The live site plays the video.
          <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer" aria-label={`Watch on YouTube: ${title}`}
             className="absolute inset-0 flex items-center justify-center" style={{ background: `linear-gradient(to top,rgba(8,20,14,.8),rgba(8,20,14,.1) 60%),url(${thumb(id)}) center/cover` }}>
            <span className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(circle at 30% 30%,rgba(27,67,50,.45),transparent 60%)" }} />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/50 bg-white/15 shadow-xl backdrop-blur-md transition-transform duration-500 group-hover:scale-90"><Play /></span>
            <span className="absolute bottom-3 left-4 text-xs text-white/85">Plays on hover on the live site</span>
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#D7F536] transition-transform duration-[4s] ease-linear group-hover:scale-x-100" />
          </a>
        ) : mode === "full" ? (
          <iframe className="absolute inset-0 h-full w-full" src={fullSrc} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb(id)} alt={title} width={480} height={360} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-out group-hover:scale-110 group-hover:saturate-125" />
            <span className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(to top,rgba(8,20,14,.8),rgba(8,20,14,.1) 60%)" }} />
            <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(circle at 50% 50%,rgba(215,245,54,.35),transparent 65%)" }} />
            {mode === "hover" && (
              <iframe className="pointer-events-none absolute inset-0 h-full w-full" src={hoverSrc} title={`${title} preview`} allow="autoplay; encrypted-media" tabIndex={-1} />
            )}
            <button onClick={() => setMode("full")} aria-label={`Play with sound: ${title}`} className="absolute inset-0 h-full w-full cursor-pointer">
              <span className={`absolute inset-0 transition-colors duration-500 ${mode === "hover" ? "bg-black/0" : "bg-black/25"}`} />
              <span className={`absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/15 shadow-xl backdrop-blur-md transition-all duration-500 ${mode === "hover" ? "scale-50 opacity-0" : "group-hover:scale-110 group-hover:bg-[#D7F536]/60"}`}><Play /></span>
              <span className={`absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white transition-opacity duration-300 ${mode === "hover" ? "opacity-100" : "opacity-0"}`}>Click for sound</span>
              {mode === "hover" && <span className="absolute inset-x-0 bottom-0 h-1 bg-[#D7F536]" style={{ animation: "sweep 12s linear" }} />}
            </button>
          </>
        )}
      </div>
      <div className="mt-3 text-[15px] font-semibold">{title}</div>
    </div>
  );
}
