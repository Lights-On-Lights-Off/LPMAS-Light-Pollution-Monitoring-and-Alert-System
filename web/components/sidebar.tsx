"use client";
import { Activity, BellRing, Gauge, Leaf, LogOut, Settings, ShieldCheck } from "lucide-react";
import { isConfigured, supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

const nav = [
  [Gauge, "Dashboard"], [Activity, "Sensor readings"],
  [BellRing, "Incidents"], [ShieldCheck, "Team & roles"], [Settings, "Settings"]
] as const;

export function Sidebar({ active = "Dashboard", onNavigate }: { active?: string; onNavigate: (page: string) => void }) {
  const router = useRouter();
  async function signOut() {
    if (isConfigured) await supabase?.auth.signOut();
    sessionStorage.removeItem("lpmas-demo-auth");
    router.replace("/login");
  }

  return <aside className="hidden min-h-screen w-64 shrink-0 flex-col bg-leaf-900 p-5 text-white lg:flex">
    <div className="mb-10 flex items-center gap-3 px-2">
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-leaf-500"><Leaf /></span>
      <div><p className="font-bold tracking-wide">LPMAS</p><p className="text-xs text-emerald-200">Flowerland Monitor</p></div>
    </div>
    <nav className="space-y-1">
      {nav.map(([Icon, label]) => <button key={label} onClick={() => onNavigate(label)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm ${active === label ? "bg-white/15 font-semibold" : "text-emerald-100 hover:bg-white/10"}`}><Icon size={19}/>{label}</button>)}
    </nav>
    <div className="mt-auto rounded-2xl bg-white/10 p-4">
      <p className="text-sm font-semibold">Farm administrator</p>
      <p className="mt-1 text-xs text-emerald-200">admin@flowerland.local</p>
      <button onClick={signOut} className="mt-4 flex items-center gap-2 text-xs text-emerald-100"><LogOut size={15}/> Sign out</button>
    </div>
  </aside>;
}
