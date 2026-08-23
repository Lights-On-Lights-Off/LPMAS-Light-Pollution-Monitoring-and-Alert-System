"use client";
import { Activity, BellRing, Gauge, LogOut, Settings, ShieldCheck } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useProfile, NAV_BY_ROLE } from "@/lib/profile";
import { useRouter } from "next/navigation";

const ALL_NAV = [
  [Gauge, "Dashboard"], [Activity, "Sensor readings"],
  [BellRing, "Incidents"], [ShieldCheck, "Team & roles"], [Settings, "Settings"]
] as const;

export function Sidebar({ active = "Dashboard", onNavigate }: { active?: string; onNavigate: (page: string) => void }) {
  const router = useRouter();
  const { profile } = useProfile();

  async function signOut() {
    await supabase?.auth.signOut();
    router.replace("/login");
  }

  const visibleNav = profile ? ALL_NAV.filter(([, label]) => NAV_BY_ROLE[profile.role].includes(label)) : ALL_NAV;

  return <aside className="hidden min-h-screen w-64 shrink-0 flex-col bg-leaf-900 p-5 text-white lg:flex">
    <div className="mb-10 flex items-center gap-3 px-2">
      <img src="/Hayag-logo.png" alt="Hayag logo" className="h-11 w-11 rounded-2xl object-contain" />
      <div><p className="font-bold tracking-wide">LPMAS</p><p className="text-xs text-amber-200">Flowerland Monitor</p></div>
    </div>
    <nav className="space-y-1">
      {visibleNav.map(([Icon, label]) => <button key={label} onClick={() => onNavigate(label)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm ${active === label ? "bg-white/15 font-semibold" : "text-amber-100 hover:bg-white/10"}`}><Icon size={19}/>{label}</button>)}
    </nav>
    <div className="mt-auto rounded-2xl bg-white/10 p-4">
      <p className="text-sm font-semibold capitalize">{profile?.full_name || profile?.role || "Loading..."}</p>
      <p className="mt-1 text-xs text-amber-200">{profile?.email ?? ""}</p>
      <button onClick={signOut} className="mt-4 flex items-center gap-2 text-xs text-amber-100"><LogOut size={15}/> Sign out</button>
    </div>
  </aside>;
}