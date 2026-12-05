"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { sendJson } from "@/lib/submit";
import BackButton from "@/components/BackButton";

export default function AdminLogin() {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!pw) return setErr("Enter the password.");
    setLoading(true);
    const r = await sendJson("/api/admin/login", { password: pw });
    setLoading(false);
    if (!r.ok) return setErr(r.error ?? "Login failed.");
    router.refresh();
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center px-5">
      <BackButton className="absolute left-5 top-5" />
      <form onSubmit={onSubmit} className="grid w-full max-w-[380px] gap-3 rounded-[26px] p-7" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="Anazone Adventures" className="mx-auto h-14 w-auto" style={{ filter: "var(--logof)" }} />
        <h1 className="h-sans text-center text-xl font-semibold">Admin sign in</h1>
        <input className={`field ${err ? "field-err" : ""}`} type="password" placeholder="Password" autoComplete="current-password" value={pw} onChange={(e) => { setPw(e.target.value); setErr(""); }} autoFocus />
        {err && <div className="err-msg" role="alert">{err}</div>}
        <button disabled={loading} className="flex items-center justify-center gap-2 rounded-full py-3.5 font-semibold text-white" style={{ background: "var(--accent)" }}>
          {loading ? <><span className="spinner" /> Signing in...</> : "Sign in"}
        </button>
      </form>
    </main>
  );
}
