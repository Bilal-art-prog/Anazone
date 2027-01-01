import Link from "next/link";
import { site, waNumber } from "@/lib/site";
import { BRAND_CLARIFICATION, ENTITY_DESCRIPTION } from "@/lib/seo";

// Brand glyphs (24x24). WhatsApp is the official logo mark (phone handset in a speech bubble).
const ICONS: Record<string, string> = {
  ig: "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.7a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z",
  yt: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z",
  tt: "M19.6 6.7a4.8 4.8 0 0 1-3.8-4.3V2h-3.4v13.7a2.9 2.9 0 1 1-2-2.7V9.5a6.3 6.3 0 1 0 5.4 6.2V8.8a8.2 8.2 0 0 0 4.8 1.5V6.9l-1-.2z",
  fb: "M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z",
  wa: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z",
};

export default function Footer() {
  const S = site();
  const social: [string, string, string][] = [
    ["ig", "Instagram", S.instagram], ["yt", "YouTube", S.youtube], ["tt", "TikTok", S.tiktok],
    ["fb", "Facebook", S.facebook], ["wa", "WhatsApp", `https://wa.me/${waNumber()}`],
  ];
  return (
    <footer className="site-footer mt-28">
      <div className="mx-auto max-w-[1240px] px-7 pb-14 pt-16 md:pt-20">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="min-w-[260px] flex-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Anazone Adventures" width={180} height={104} loading="lazy" className="h-[76px] w-auto" />
            <p className="mt-3.5 text-[15px] text-[#A1A1AA]">Your Trip, Your Way</p>
            <p className="mt-1 text-[14px] font-medium text-[#F5F5F0]">Only with Anazone</p>
            <p className="mt-3 max-w-[320px] text-xs leading-relaxed text-[#A1A1AA]">
              {ENTITY_DESCRIPTION} {BRAND_CLARIFICATION}
            </p>
          </div>
          <div className="min-w-[220px] flex-1 text-[15px] leading-8 text-[#A1A1AA]">
            <div className="mb-1.5 font-semibold text-[#F5F5F0]">Contact</div>
            <div>{S.phone} (call or WhatsApp)</div>
            <div>{S.email}</div>
            <div>{S.address}</div>
          </div>
          <div className="min-w-[160px] flex-1 text-[15px] leading-8">
            <div className="mb-1.5 font-semibold text-[#F5F5F0]">Explore</div>
            <nav className="flex flex-col gap-1.5 text-[14.5px] text-[#A1A1AA]" aria-label="Footer navigation">
              <Link href="/trips" className="transition-colors hover:text-[#F5F5F0] hover:underline">Tour Packages</Link>
              <Link href="/destinations" className="transition-colors hover:text-[#F5F5F0] hover:underline">Destinations</Link>
              <Link href="/schools-colleges-universities" className="transition-colors hover:text-[#F5F5F0] hover:underline">School &amp; University Trips</Link>
              <Link href="/couples-private-trips" className="transition-colors hover:text-[#F5F5F0] hover:underline">Couples &amp; Private Trips</Link>
              <Link href="/offers" className="transition-colors hover:text-[#F5F5F0] hover:underline">Group Offers</Link>
              <Link href="/blog" className="transition-colors hover:text-[#F5F5F0] hover:underline">Travel Blog</Link>
              <Link href="/faq" className="transition-colors hover:text-[#F5F5F0] hover:underline">FAQ</Link>
              <Link href="/about" className="transition-colors hover:text-[#F5F5F0] hover:underline">About</Link>
              <Link href="/policies" className="transition-colors hover:text-[#F5F5F0] hover:underline">Booking Policies</Link>
              <Link href="/contact" className="transition-colors hover:text-[#F5F5F0] hover:underline">Contact</Link>
              <a href="/llms.txt" className="transition-colors hover:text-[#F5F5F0] hover:underline">llms.txt</a>
            </nav>
          </div>
          <div className="min-w-[160px] flex-1 text-[15px] leading-8">
            <div className="mb-1.5 font-semibold text-[#F5F5F0]">Follow</div>
            <div className="flex flex-col gap-2">
              {social.filter(([, , href]) => href).map(([cls, label, href]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className={`soc ${cls}`} aria-label={label}>
                  <span className="soc-ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={ICONS[cls]} /></svg></span>
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-[#A1A1AA]">&copy; {new Date().getFullYear()} Anazone Adventures</div>
      </div>
    </footer>
  );
}
