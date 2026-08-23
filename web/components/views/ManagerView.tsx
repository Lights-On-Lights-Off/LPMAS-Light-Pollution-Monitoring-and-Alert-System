"use client";
import { useState } from "react";
import { Activity, AlertTriangle, Plus, Trash2 } from "lucide-react";
import { Card, Badge } from "../ui";
import { mockKPIs, mockActivityLog, mockGreenhouses, mockRecycleBin } from "@/lib/mockData";

const TABS = ["Overview", "Greenhouses", "Recycle bin"] as const;

export function ManagerView() {
  const [tab, setTab] = useState<typeof TABS[number]>("Overview");

  return <div className="space-y-6 p-6 md:p-8">
    <div><h1 className="text-2xl font-bold">Manager dashboard</h1><p className="mt-1 text-sm text-white/50">KPIs, activity, and greenhouse configuration.</p></div>

    <div className="flex gap-2 border-b border-white/10 pb-2">
      {TABS.map(t => <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-3 py-1.5 text-sm ${tab === t ? "bg-leaf-500/15 font-semibold text-leaf-500" : "text-white/50"}`}>{t}</button>)}
    </div>

    {tab === "Overview" && <>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card><p className="text-sm text-white/50">Active greenhouses</p><p className="mt-1 text-2xl font-bold">{mockKPIs.greenhousesActive}</p></Card>
        <Card><p className="text-sm text-white/50">Open incidents</p><p className="mt-1 text-2xl font-bold">{mockKPIs.openIncidents}</p></Card>
        <Card><p className="text-sm text-white/50">Sensors online</p><p className="mt-1 text-2xl font-bold">{mockKPIs.sensorsOnline}</p></Card>
      </div>
      <Card>
        <p className="mb-3 flex items-center gap-2 font-bold"><Activity size={18}/> Activity log</p>
        <div className="space-y-2">{mockActivityLog.map((a, i) => <div key={i} className="flex gap-3 border-b border-white/5 py-2 text-sm last:border-0"><span className="text-white/40">{a.time}</span><span>{a.text}</span></div>)}</div>
      </Card>
      <Card>
        <p className="mb-2 flex items-center gap-2 font-bold"><AlertTriangle size={18}/> Soft alerts</p>
        <p className="text-sm text-white/50">1 sensor drifted toward its minimum, no violation yet.</p>
      </Card>
    </>}

    {tab === "Greenhouses" && <Card>
      <div className="mb-4 flex items-center justify-between">
        <p className="font-bold">Greenhouse entries</p>
        <button className="flex items-center gap-1 rounded-lg bg-leaf-500 px-3 py-1.5 text-sm font-semibold text-ink"><Plus size={15}/> Add greenhouse</button>
      </div>
      <div className="space-y-2">
        {mockGreenhouses.map(g => <div key={g.id} className="flex items-center justify-between rounded-xl bg-white/[0.03] p-3">
          <div><p className="font-semibold">{g.name}</p><p className="text-xs text-white/50">{g.crop} · started {g.startedOn}</p></div>
          <div className="flex items-center gap-3"><Badge tone="green">{g.phase}</Badge><button className="text-white/40 hover:text-red-400"><Trash2 size={16}/></button></div>
        </div>)}
      </div>
    </Card>}

    {tab === "Recycle bin" && <Card>
      <p className="mb-4 font-bold">Recycle bin</p>
      <div className="space-y-2">
        {mockRecycleBin.map(r => <div key={r.id} className="flex items-center justify-between rounded-xl bg-white/[0.03] p-3 text-sm">
          <div><p className="font-semibold">{r.name}</p><p className="text-xs text-white/50">{r.type} · deleted {r.deletedOn} by {r.deletedBy}</p></div>
          <button className="text-xs font-semibold text-leaf-500">Restore</button>
        </div>)}
      </div>
    </Card>}
  </div>;
}