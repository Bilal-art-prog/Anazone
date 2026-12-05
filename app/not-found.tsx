import Link from "next/link";
import BackButton from "@/components/BackButton";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <BackButton className="absolute left-5 top-5" />
      <div className="h-sans text-[clamp(60px,12vw,140px)] font-semibold leading-none">404</div>
      <p className="mt-4 text-lg" style={{ color: "var(--muted)" }}>This page wandered off the trail.</p>
      <Link href="/" className="mt-8 rounded-full px-6 py-3.5 text-sm font-semibold text-[#141613]" style={{ background: "var(--lime)", border: "1px solid var(--lime)" }}>Back to home</Link>
    </main>
  );
}
