import type { Metadata } from "next";
import AdminDashboard from "../components/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Portal | DANSales",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
