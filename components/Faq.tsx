"use client";
import { useState } from "react";
import { waLink, greet } from "@/lib/data";

export default function Faq({ faqs }: { faqs: [string, string][] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" data-reveal className="mx-auto max-w-[1240px] px-7 pt-32">
      <div className="flex flex-wrap gap-10">
        <div className="min-w-[260px] flex-1">
          <h2 className="h-sans text-[clamp(34px,4.6vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]">Questions, answered</h2>
          <p className="mb-7 mt-3 max-w-[360px] text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>Cannot find yours? Ask us directly. We reply the same day.</p>
          <a href={waLink(greet + "I have a question about a trip.")} className="inline-block rounded-full px-6 py-3.5 text-sm font-semibold text-[#141613]" style={{ background: "var(--lime)", border: "1px solid var(--lime)" }}>Ask on WhatsApp</a>
        </div>
        <div className="min-w-[300px] flex-[1.7]">
          {faqs.map(([q, a], i) => (
            <div key={q} className={i === open ? "faq-open" : ""} style={{ borderTop: "1px solid var(--line)", borderBottom: i === faqs.length - 1 ? "1px solid var(--line)" : undefined }}>
              <button
                onClick={() => setOpen(i === open ? null : i)}
                aria-expanded={i === open}
                className="btn3d faq-q flex w-full items-center justify-between gap-4 px-4 py-5 text-left text-[17px] font-semibold"
                style={{ borderRadius: 16 }}
              >
                <span>{q}</span>
                <span className="faq-plus flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xl" style={{ border: "1px solid var(--line)", transform: i === open ? "rotate(45deg)" : "none" }}>+</span>
              </button>
              <div className="faq-body"><div><p className="px-4 pb-5 pr-10 text-[15.5px] leading-relaxed" style={{ color: "var(--muted)" }}>{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
