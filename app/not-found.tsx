import type { Metadata } from "next";
import Link from "next/link";
import BackButton from "@/components/BackButton";

export const metadata: Metadata = {
  title: "Page Not Found | Anazone Adventures",
  description: "The requested page could not be found. Browse our northern Pakistan tour packages and destinations.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <BackButton className="absolute left-5 top-5" />
      <h1 className="h-sans text-[clamp(60px,12vw,140px)] font-semibold leading-none">404</h1>
      <p className="mt-4 text-lg" style={{ color: "var(--muted)" }}>This page wandered off the trail.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full px-6 py-3.5 text-sm font-semibold text-[#141613]" style={{ background: "var(--lime)", border: "1px solid var(--lime)" }}>Back to home</Link>
        <Link href="/trips" className="rounded-full px-6 py-3.5 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>Browse tour packages</Link>
        <Link href="/contact" className="rounded-full px-6 py-3.5 text-sm font-semibold" style={{ border: "1.5px solid var(--ink)" }}>Contact us</Link>
      </div>
    </main>
  );
}
