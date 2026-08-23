"use client";
import { useState } from "react";
import { BarChart3, Database, Trash2, UserPlus, Users } from "lucide-react";
import { Card, Badge } from "../ui";
import { mockKPIs, mockTeam } from "@/lib/mockData";

const TABS = ["Overview", "Team", "System settings"] as const;

export function AdminView() {
  const [tab, setTab] = useState<typeof TABS[number]>("Overview");

  return <div className="space-y-6 p-6 md:p-8">
    <div><h1 className="text-2xl font-bold">Admin dashboard</h1><p className="mt-1 text-sm text-white/50">Full system visibility and configuration.</p></div>

    <div className="flex gap-2 border-b border-white/10 pb-2">
      {TABS.map(t => <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-3 py-1.5 text-sm ${tab === t ? "bg-leaf-500/15 font-semibold text-leaf-500" : "text-white/50"}`}>{t}</button>)}
    </div>

    {tab === "Overview" && <>
      <div className="grid gap-4 sm:grid-cols-4">
        <Card><p className="text-sm text-white/50">Greenhouses</p><p className="mt-1 text-2xl font-bold">{mockKPIs.greenhousesActive}</p></Card>
        <Card><p className="text-sm text-white/50">Sensors</p><p className="mt-1 text-2xl font-bold">{mockKPIs.sensorsOnline}</p></Card>
        <Card><p className="text-sm text-white/50">Incidents</p><p className="mt-1 text-2xl font-bold">{mockKPIs.openIncidents}</p></Card>
        <Card><p className="text-sm text-white/50">Team members</p><p className="mt-1 text-2xl font-bold">{mockTeam.length}</p></Card>
      </div>
      <Card><p className="mb-3 flex items-center gap-2 font-bold"><BarChart3 size={18}/> Lux trend, all sensors</p><div className="grid h-40 place-items-center text-sm text-white/40">Chart placeholder — wire to /api/dashboard once live</div></Card>
    </>}

    {tab === "Team" && <Card>
      <div className="mb-4 flex items-center justify-between">
        <p className="font-bold">Team management</p>
        <button className="flex items-center gap-1 rounded-lg bg-leaf-500 px-3 py-1.5 text-sm font-semibold text-ink"><UserPlus size={15}/> Add user</button>
      </div>
      <div className="space-y-2">
        {mockTeam.map(m => <div key={m.id} className="flex items-center justify-between rounded-xl bg-white/[0.03] p-3">
          <div className="flex items-center gap-3"><span className="rounded-full bg-leaf-500/15 p-2 text-leaf-500"><Users size={16}/></span><div><p className="font-semibold">{m.name}</p><p className="text-xs text-white/50">{m.email}</p></div></div>
          <div className="flex items-center gap-3">
            <select defaultValue={m.role} className="rounded-lg bg-white/5 px-2 py-1 text-xs capitalize"><option value="technician">technician</option><option value="manager">manager</option><option value="admin">admin</option></select>
            <button className="text-white/40 hover:text-red-400"><Trash2 size={16}/></button>
          </div>
        </div>)}
      </div>
    </Card>}

    {tab === "System settings" && <Card className="max-w-xl space-y-5">
      <p className="font-bold">Phase cycle configuration</p>
      <div className="flex items-center justify-between text-sm"><span className="text-white/60">Illumination phase length</span><input type="number" defaultValue={30} className="w-20 rounded-lg bg-white/5 px-2 py-1 text-right"/></div>
      <div className="flex items-center justify-between text-sm"><span className="text-white/60">Dark phase length</span><input type="number" defaultValue={60} className="w-20 rounded-lg bg-white/5 px-2 py-1 text-right"/></div>
      <p className="text-xs text-white/40">Default cycle is 90 days total (30 illumination + 60 dark). Adjust per crop as needed.</p>
      <div className="border-t border-white/10 pt-5">
        <p className="mb-3 flex items-center gap-2 font-bold text-red-300"><Database size={16}/> Data management</p>
        <button className="rounded-lg border border-red-400/30 px-3 py-2 text-sm text-red-300 hover:bg-red-500/10">Clear system cache</button>
        <button className="ml-3 rounded-lg border border-red-400/30 px-3 py-2 text-sm text-red-300 hover:bg-red-500/10">Delete system data</button>
      </div>
    </Card>}
  </div>;
}