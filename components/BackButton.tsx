"use client";
import { useRouter } from "next/navigation";

// "← Back": one step back in the visitor's history; falls back to `fallback` (home) when they
// arrived directly (no previous page on this site, e.g. opened from WhatsApp or Google).
export default function BackButton({ fallback = "/", label = "Back", className = "" }: { fallback?: string; label?: string; className?: string }) {
  const router = useRouter();
  const goBack = () => {
    let sameSite = false;
    try { sameSite = !!document.referrer && new URL(document.referrer).origin === window.location.origin; } catch {}
    if (sameSite && window.history.length > 1) router.back();
    else router.push(fallback);
  };
  return (
    <button type="button" onClick={goBack} className={`back-btn ${className}`} aria-label={`${label} to previous page`}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 12H5M11 6l-6 6 6 6" />
      </svg>
      <span>{label}</span>
    </button>
  );
}
