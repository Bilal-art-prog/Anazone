"use client";
import { useState } from "react";
import InquiryForm from "@/components/InquiryForm";

const Icon = ({ s = 26 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.4-1.7a11.9 11.9 0 0 0 5.6 1.4C18.600 23.700 24 18.400 24 11.800c0-3.200-1.200-6.200-3.500-8.300zM12 21.700a9.800 9.800 0 0 1-5-1.400l-.4-.2-3.800 1 1-3.700-.2-.4a9.800 9.800 0 0 1-1.500-5.200C2.100 6.400 6.500 2 12 2c2.600 0 5.100 1 6.900 2.900a9.700 9.700 0 0 1 2.900 6.900c0 5.400-4.400 9.900-9.800 9.900zm5.400-7.400c-.3-.1-1.800-.9-2-1-.3-.1-.5-.1-.7.100l-1 1.200c-.2.200-.4.200-.7.100a8 8 0 0 1-4-3.500c-.3-.5.300-.5.900-1.600.1-.2 0-.4 0-.5l-.9-2.200c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.100-.8.400-.3.300-1 1-1 2.500s1.100 2.900 1.200 3.100c.1.200 2.100 3.200 5.100 4.500 1.900.8 2.600.9 3.600.7.600-.1 1.800-.7 2-1.400.3-.7.3-1.300.2-1.400-.1-.1-.3-.2-.6-.3z" />
  </svg>
);

export default function WhatsAppWidget({ visible, tripNames }: { visible: boolean; tripNames: string[] }) {
  const [open, setOpen] = useState(false);

  if (!visible && !open) return null;
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 md:bottom-6 md:right-6">
      {open && (
        <div className="pop w-[min(92vw,360px)] overflow-hidden rounded-[26px] shadow-2xl" style={{ background: "var(--card)", border: "1px solid var(--line)", color: "var(--ink)" }}>
          <div className="flex items-center gap-3 p-4 text-white" style={{ background: "linear-gradient(135deg,#128c3e,#0b5d29)" }}>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20"><Icon s={24} /></span>
            <div className="flex-1">
              <div className="h-sans text-[16px] font-semibold">Anazone Adventures</div>
              <div className="text-[12px] opacity-90">We reply the same day</div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-lg leading-none">&times;</button>
          </div>
          <div className="max-h-[70vh] overflow-y-auto p-4" data-lenis-prevent>
            <InquiryForm tripNames={tripNames} compact submitLabel="Send request" />
          </div>
        </div>
      )}
      <div className="relative">
      <span className="wa-ring" />
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Chat on WhatsApp"
        className="wafab btn3d relative flex items-center gap-2.5 rounded-full px-5 py-3.5 text-[15px] font-bold text-white shadow-xl"
      >
        <span className="waicon"><Icon /></span>
        <span>{open ? "Close" : "Chat with us"}</span>
      </button>
      </div>
    </div>
  );
}
