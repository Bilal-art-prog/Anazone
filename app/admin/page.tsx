import type { Metadata } from "next";
import { isAdmin } from "@/lib/auth";
import { getInquiries, getReviews, getTrips } from "@/lib/db";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin | Anazone Adventures", robots: { index: false, follow: false } };

export default async function AdminPage() {
  if (!isAdmin()) return <AdminLogin />;
  const [inquiries, reviews, trips] = await Promise.all([getInquiries(), getReviews(true), getTrips(true)]);
  return <AdminDashboard inquiries={inquiries} reviews={reviews} trips={trips} />;
}
