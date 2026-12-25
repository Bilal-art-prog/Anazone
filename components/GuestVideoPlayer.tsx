"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

// Guest stories & social video player. Videos come from the database (managed in /admin -> Videos).
// - YouTube: thumbnail first; nothing loads from YouTube until Play. Play/pause + mute via the iframe API.
// - Facebook / Instagram / TikTok: official embed players (they bring their own controls).
// - mp4: native <video>.

export type PlayerVideo = { id: number; kind: "youtube" | "facebook" | "instagram" | "tiktok" | "mp4"; src: string; title: string; caption: string; poster: string };

const PLATFORM: Record<PlayerVideo["kind"], string> = { youtube: "YouTube", facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok", mp4: "Video" };
const vertical = (v: PlayerVideo) => v.kind === "instagram" || v.kind === "tiktok" || (v.kind === "facebook" && /\/reel\//.test(v.src));
const thumbOf = (v: PlayerVideo) => v.poster || (v.kind === "youtube" ? `https://i.ytimg.com/vi/${v.src}/hqdefault.jpg` : "");
const openUrl = (v: PlayerVideo) => (v.kind === "youtube" ? `https://www.youtube.com/watch?v=${v.src}` : v.src);
const controllable = (v: PlayerVideo) => v.kind === "youtube" || v.kind === "mp4";

function embedSrc(v: PlayerVideo, muted: boolean) {
  switch (v.kind) {
    case "youtube": return `https://www.youtube-nocookie.com/embed/${v.src}?enablejsapi=1&autoplay=1&mute=${muted ? 1 : 0}&controls=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`;
    case "facebook": return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(v.src)}&show_text=false&autoplay=true&mute=${muted ? 1 : 0}`;
    case "instagram": return `${v.src.replace(/\/$/, "")}/embed`;
    case "tiktok": { const id = v.src.match(/video\/(\d+)/)?.[1]; return id ? `https://www.tiktok.com/embed/v2/${id}` : v.src; }
    default: return v.src;
  }
}

const P = (d: string) => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d} /></svg>;
const S = (d: string) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
const I = {
  play: P("M7 4.5v15l13-7.5z"), pause: P("M6 4h4v16H6zM14 4h4v16h-4z"),
  on: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /></svg>,
  off: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M17 9l5 6M22 9l-5 6" /></svg>,
  prev: S("M15 6l-6 6 6 6"), next: S("M9 6l6 6-6 6"),
  ext: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>,
};
const BRAND: Record<string, string> = {
  youtube: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z",
  instagram: "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.7a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z",
  tiktok: "M19.6 6.7a4.8 4.8 0 0 1-3.8-4.3V2h-3.4v13.7a2.9 2.9 0 1 1-2-2.7V9.5a6.3 6.3 0 1 0 5.4 6.2V8.8a8.2 8.2 0 0 0 4.8 1.5V6.9l-1-.2z",
  facebook: "M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z",
  mp4: "M7 4.5v15l13-7.5z",
};

export default function GuestVideoPlayer({ videos }: { videos: PlayerVideo[] }) {
  const [tab, setTab] = useState<"stories" | "channel">("stories");
  const [idx, setIdx] = useState(0);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [srcMuted, setSrcMuted] = useState(false); // mute baked into the embed URL only when a video (re)loads
  const [ready, setReady] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const v = videos[idx];
  const st = site();
  const channels = [
    { key: "youtube", label: "YouTube", url: st.youtube, cta: "Trip films & guest stories" },
    { key: "facebook", label: "Facebook", url: st.facebook, cta: "Reels & trip albums" },
    { key: "instagram", label: "Instagram", url: st.instagram, cta: "Reels & daily stories" },
    { key: "tiktok", label: "TikTok", url: st.tiktok, cta: "Short clips" },
  ].filter((c) => c.url);
  const handle = (url: string) => { try { return new URL(url).pathname.replace(/^\/|\/$/g, "") || url; } catch { return url; } };

  const yt = (func: string) => frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args: [] }), "*");
  const go = (i: number) => {
    const n = (i + videos.length) % videos.length;
    setIdx(n); setPaused(false); setReady(false); setSrcMuted(muted);
    strip.current?.children[n]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };
  const start = () => { setStarted(true); setPaused(false); setReady(false); setSrcMuted(muted); };
  const togglePlay = () => {
    if (!started) return start();
    if (v.kind === "youtube") yt(paused ? "playVideo" : "pauseVideo");
    else if (vid.current) { if (paused) void vid.current.play(); else vid.current.pause(); }
    setPaused(!paused);
  };
  const toggleMute = () => { if (v.kind === "youtube") yt(muted ? "unMute" : "mute"); setMuted(!muted); };

  useEffect(() => {
    if (tab === "channel" && started && !paused && v && controllable(v)) {
      if (v.kind === "youtube") yt("pauseVideo"); else vid.current?.pause();
      setPaused(true);
    }
  }, [tab]); // eslint-disable-line react-hooks/exhaustive-deps

  const onKey = (e: React.KeyboardEvent) => {
    if (tab !== "stories" || !videos.length) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
  };

  return (
    <div className="gvp" onKeyDown={onKey}>
      <div className="gvp-tabs" role="tablist" aria-label="Guest videos and channels">
        <button role="tab" aria-selected={tab === "stories"} className={tab === "stories" ? "on" : ""} onClick={() => setTab("stories")}>Guest stories</button>
        <button role="tab" aria-selected={tab === "channel"} className={tab === "channel" ? "on" : ""} onClick={() => setTab("channel")}>Our channels</button>
        {tab === "stories" && videos.length > 0 && <span className="gvp-count">{String(idx + 1).padStart(2, "0")} / {String(videos.length).padStart(2, "0")}</span>}
      </div>

      {tab === "stories" ? (
        videos.length === 0 || !v ? (
          <div className="gvp-empty">
            <div className="h-sans text-lg font-semibold">Guest videos coming soon</div>
            <p>Watch our latest trips on our channels while we add guest stories here.</p>
            <button className="gvp-chip" onClick={() => setTab("channel")}>See our channels</button>
          </div>
        ) : (
          <>
            <div className={`gvp-stage ${vertical(v) ? "is-vertical" : ""}`}>
              {!started && (
                <button className="gvp-poster" onClick={start} aria-label={`Play: ${v.title}`}>
                  {thumbOf(v) ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={thumbOf(v)} src={thumbOf(v)} alt={v.title} width={480} height={360} loading="lazy" />
                  ) : (
                    <span className={`gvp-brandtile ${v.kind}`} aria-hidden="true">
                      <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor"><path d={BRAND[v.kind]} /></svg>
                      <span>{PLATFORM[v.kind]} {vertical(v) ? "reel" : "video"}</span>
                    </span>
                  )}
                  <span className="gvp-big">{I.play}</span>
                </button>
              )}
              {started && v.kind === "mp4" && (
                <video key={v.src} ref={vid} src={v.src} poster={v.poster || undefined} autoPlay playsInline muted={muted}
                  onCanPlay={() => setReady(true)} onPause={() => setPaused(true)} onPlay={() => setPaused(false)} onEnded={() => go(idx + 1)} />
              )}
              {started && v.kind !== "mp4" && (
                <iframe key={`${v.id}-${srcMuted}`} ref={frame} src={embedSrc(v, srcMuted)} title={v.title} onLoad={() => setReady(true)}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write" allowFullScreen scrolling="no" />
              )}
              {started && !ready && <span className="gvp-spin" aria-hidden="true" />}
              {started && paused && v.kind === "youtube" && <button className="gvp-veil" onClick={togglePlay} aria-label="Resume">{I.play}</button>}
            </div>

            <div className="gvp-bar">
              <div className="gvp-cap">
                <div className="gvp-title">{v.title}</div>
                <div className="gvp-meta">{v.caption || `From the Anazone ${PLATFORM[v.kind]} channel`}</div>
              </div>
              <div className="gvp-ctrls">
                <button onClick={() => go(idx - 1)} aria-label="Previous video" disabled={videos.length < 2}>{I.prev}</button>
                {controllable(v) && <button className="gvp-main" onClick={togglePlay} aria-label={!started || paused ? "Play" : "Pause"}>{!started || paused ? I.play : I.pause}</button>}
                {!controllable(v) && !started && <button className="gvp-main" onClick={start} aria-label="Play">{I.play}</button>}
                <button onClick={() => go(idx + 1)} aria-label="Next video" disabled={videos.length < 2}>{I.next}</button>
                {controllable(v) && <button onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"} aria-pressed={muted}>{muted ? I.off : I.on}</button>}
                <a href={openUrl(v)} target="_blank" rel="noopener noreferrer" aria-label={`Open on ${PLATFORM[v.kind]}`} title={`Open on ${PLATFORM[v.kind]}`}>{I.ext}</a>
              </div>
            </div>

            {videos.length > 1 && (
              <div ref={strip} className="gvp-strip" role="list" data-lenis-prevent>
                {videos.map((x, i) => (
                  <button key={x.id} role="listitem" className={i === idx ? "on" : ""} onClick={() => go(i)} aria-label={`Play ${x.title}`} aria-current={i === idx}>
                    {thumbOf(x) ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={thumbOf(x)} alt={x.title} width={160} height={90} loading="lazy" />
                    ) : (
                      <span className={`gvp-nothumb ${x.kind}`}><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={BRAND[x.kind]} /></svg></span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </>
        )
      ) : (
        <div className="gvp-channels">
          <p>More guest stories, reels and trip videos from Anazone.</p>
          {channels.length === 0 ? (
            <div className="gvp-empty"><p>Channel links will appear here once they are added.</p></div>
          ) : (
            channels.map((c) => (
              <a key={c.key} href={c.url} target="_blank" rel="noopener noreferrer" className={`gvp-ch ${c.key}`}>
                <span className="gvp-ch-ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={BRAND[c.key]} /></svg></span>
                <span className="gvp-ch-txt"><b>{c.label}</b><small>{handle(c.url)} · {c.cta}</small></span>
                <span className="gvp-ch-go">{I.ext}</span>
              </a>
            ))
          )}
        </div>
      )}
    </div>
  );
}
