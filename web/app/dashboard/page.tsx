"use client";
import { Sidebar } from "@/components/sidebar";
import { TechnicianView } from "@/components/views/TechnicianView";
import { ManagerView } from "@/components/views/ManagerView";
import { AdminView } from "@/components/views/AdminView";
import { useProfile } from "@/lib/profile";

export default function DashboardPage() {
  const { profile, loading } = useProfile();

  return <div className="flex min-h-screen bg-ink">
    <Sidebar />
    <main className="flex-1">
      {loading && <p className="p-8 text-white/50">Loading...</p>}
      {!loading && profile?.role === "technician" && <TechnicianView />}
      {!loading && profile?.role === "manager" && <ManagerView />}
      {!loading && profile?.role === "admin" && <AdminView />}
      {!loading && !profile && <p className="p-8 text-white/50">No profile found. Contact an admin.</p>}
    </main>
  </div>;
}