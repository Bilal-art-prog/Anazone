"use client";
import { useState } from "react";

export type ApiResult = { ok: boolean; error?: string; errors?: Record<string, string>; id?: number };

export async function sendJson(url: string, data: unknown, method = "POST"): Promise<ApiResult> {
  try {
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: data === undefined ? undefined : JSON.stringify(data) });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, error: j.error || `Request failed (${res.status}).`, errors: j.errors };
    return { ok: true, ...j };
  } catch {
    return { ok: false, error: "Network error. Check your connection and try again." };
  }
}

// Form state helper: loading, field errors, top-level error and success.
export function useSubmit() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  async function submit(url: string, data: unknown, clientErrors: Record<string, string> = {}) {
    setError("");
    if (Object.keys(clientErrors).length) { setErrors(clientErrors); return false; }
    setLoading(true);
    const r = await sendJson(url, data);
    setLoading(false);
    setErrors(r.errors ?? {});
    if (!r.ok) { setError(r.error ?? "Something went wrong."); return false; }
    setDone(true);
    return true;
  }
  const reset = () => { setDone(false); setErrors({}); setError(""); };
  return { loading, errors, error, done, submit, reset };
}
