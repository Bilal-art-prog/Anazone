"use client";
import { setSite, type SiteSettings } from "@/lib/site";

// Makes the admin-edited site settings available to every client component (via site()).
// setSite runs during render, before any child renders, so children always read current values.
export default function SiteProvider({ settings, children }: { settings: SiteSettings; children: React.ReactNode }) {
  setSite(settings);
  return <>{children}</>;
}
