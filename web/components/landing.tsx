"use client";

import Link from "next/link";
import {
  Activity, ArrowRight, BellRing, CheckCircle2, CloudSun,
  Database, Leaf, Menu, Radio, ShieldCheck, Sprout, X
} from "lucide-react";
import { useState } from "react";

const features = [
  {
    icon: <CloudSun />,
    title: "Continuous light monitoring",
    text: "Track BH1750FVI lux readings throughout each greenhouse crop cycle."
  },
  {
    icon: <BellRing />,
    title: "Instant intrusion alerts",
    text: "Notify farm staff when light remains above the configured safe threshold."
  },
  {
    icon: <Sprout />,
    title: "Phase-aware lux monitoring",
    text: "Tracks the illumination-phase target range and dark-phase ceiling automatically."
  },
  {
    icon: <ShieldCheck />,
    title: "Role-based access",
    text: "Give administrators, managers, and technicians the access they need."
  },
  {
    icon: <Activity />,
    title: "Live operational dashboard",
    text: "See device status, readings, active incidents, and crop progress in one place."
  },
  {
    icon: <Database />,
    title: "Reliable event history",
    text: "Keep sensor measurements and incident records for review and reporting."
  }
];

export function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);

  return <main className="min-h-screen overflow-hidden bg-[#f7faf7] text-ink">
    <header className="relative z-20 border-b border-white/10 bg-leaf-900 text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <img src="/Hayag-logo.png" alt="Hayag logo" className="h-11 w-11 rounded-2xl object-contain" />
          <div><p className="font-bold tracking-wide">LPMAS</p><p className="text-xs text-amber-200">Flowerland Monitor</p></div>
        </Link>
        <div className="hidden items-center gap-8 text-sm text-emerald-100 md:flex">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#how-it-works" className="hover:text-white">How it works</a>
          <a href="#about" className="hover:text-white">About</a>
          <Link href="/login" className="rounded-xl bg-white px-5 py-2.5 font-semibold text-leaf-900 hover:bg-emerald-50">
            Sign in
          </Link>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-xl p-2 md:hidden" aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>
      {menuOpen && <div className="space-y-2 border-t border-white/10 px-5 py-4 md:hidden">
        <a href="#features" onClick={() => setMenuOpen(false)} className="block py-2">Features</a>
        <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="block py-2">How it works</a>
        <a href="#about" onClick={() => setMenuOpen(false)} className="block py-2">About</a>
        <Link href="/login" className="mt-2 block rounded-xl bg-white px-5 py-3 text-center font-semibold text-leaf-900">Sign in</Link>
      </div>}
    </header>

    <section className="relative bg-leaf-900 pb-24 pt-16 text-white md:pb-32 md:pt-24">
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_30%,#4ade80_0,transparent_32%),radial-gradient(circle_at_85%_15%,#fbbf24_0,transparent_20%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-100">
            <Radio size={16} /> IoT protection for controlled horticulture
          </span>
          <h1 className="mt-7 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Protect every dark period from unwanted light.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-emerald-100">
            LPMAS detects greenhouse light intrusion in real time, alerts farm staff, and preserves the photoperiod conditions needed for consistent, high-quality flowers.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/login" className="inline-flex items-center gap-2 rounded-xl bg-leaf-500 px-6 py-3.5 font-semibold text-white hover:bg-leaf-600">
              Sign in to dashboard <ArrowRight size={18} />
            </Link>
            <a href="#how-it-works" className="rounded-xl border border-white/25 px-6 py-3.5 font-semibold hover:bg-white/10">
              See how it works
            </a>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-emerald-100">
            <span className="flex items-center gap-2"><CheckCircle2 size={17} /> 30-second readings</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={17} /> Threshold-duration detection</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={17} /> Email alerts</span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 rounded-full bg-leaf-500/20 blur-3xl" />
          <div className="relative rounded-3xl border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur">
            <div className="rounded-2xl bg-white p-5 text-ink">
              <div className="flex items-center justify-between">
                <div><p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Pilot Greenhouse 01</p><p className="mt-1 font-bold">Dark period monitoring</p></div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">Online</span>
              </div>
              <div className="mt-7 grid grid-cols-2 gap-3">
                <PreviewMetric label="Current light" value="1.4 lux" safe />
                <PreviewMetric label="Threshold" value="5.0 lux" />
                <PreviewMetric label="Crop phase" value="Dark period" />
                <PreviewMetric label="Device" value="Connected" safe />
              </div>
              <div className="mt-4 rounded-2xl bg-slate-50 p-4">
                <div className="flex items-end gap-1.5">
                  {[22, 30, 24, 38, 31, 28, 35, 30, 26, 42, 29, 32, 25, 34, 27, 31].map((height, i) =>
                    <span key={i} className="flex-1 rounded-t bg-leaf-500/70" style={{ height }} />
                  )}
                </div>
                <div className="mt-3 flex justify-between text-[10px] text-slate-400"><span>18:00</span><span>00:00</span><span>06:00</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="features" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <SectionHeading eyebrow="Everything in one system" title="Monitor, detect, and respond with confidence" text="LPMAS combines crop-cycle management, IoT sensor data, alerts, and incident records in a focused farm operations platform." />
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {features.map(feature => <article key={feature.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
          <span className="inline-flex rounded-2xl bg-leaf-50 p-3 text-leaf-600">{feature.icon}</span>
          <h3 className="mt-5 text-lg font-bold">{feature.title}</h3>
          <p className="mt-2 leading-7 text-slate-500">{feature.text}</p>
        </article>)}
      </div>
    </section>

    <section id="how-it-works" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Simple field workflow" title="From sensor reading to farm response" text="A transparent process keeps staff informed without replacing human judgment." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <Step number="01" title="Measure" text="The ESP32 and BH1750FVI send timestamped lux readings every 30 seconds." />
          <Step number="02" title="Evaluate" text="LPMAS checks the active batch, dark-period schedule, threshold, and breach duration." />
          <Step number="03" title="Respond" text="An incident opens, staff receive an alert, and corrective action is recorded." />
        </div>
      </div>
    </section>

    <section id="about" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="overflow-hidden rounded-3xl bg-leaf-900 px-6 py-12 text-white md:px-12">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div><p className="text-sm font-semibold uppercase tracking-widest text-emerald-300">Built for Flowerland</p><h2 className="mt-3 text-3xl font-bold">Ready to protect the next crop cycle?</h2><p className="mt-4 max-w-2xl leading-7 text-emerald-100">Start with one representative greenhouse today. The system is ready to grow across all 18 greenhouses as devices are added.</p></div>
          <Link href="/dashboard" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-leaf-900">Go to dashboard <ArrowRight size={18} /></Link>
        </div>
      </div>
    </section>

    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-slate-500 lg:px-8">
        <div><img src="/Hayag-logo.png" alt="Hayag logo" className="h-11 w-11 rounded-2xl object-contain" /> LPMAS</div>
        <p>Light Pollution and Intrusion Monitoring and Alert System</p>
      </div>
    </footer>
  </main>;
}

function PreviewMetric({ label, value, safe = false }: { label: string; value: string; safe?: boolean }) {
  return <div className="rounded-xl border border-slate-100 p-3"><p className="text-xs text-slate-400">{label}</p><p className={`mt-1 font-bold ${safe ? "text-emerald-600" : ""}`}>{value}</p></div>;
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <div className="mx-auto max-w-2xl text-center"><p className="text-sm font-bold uppercase tracking-widest text-leaf-600">{eyebrow}</p><h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2><p className="mt-4 leading-7 text-slate-500">{text}</p></div>;
}

function Step({ number, title, text }: { number: string; title: string; text: string }) {
  return <article className="relative rounded-2xl border border-slate-200 p-6"><span className="text-4xl font-black text-leaf-100">{number}</span><h3 className="mt-3 text-xl font-bold">{title}</h3><p className="mt-2 leading-7 text-slate-500">{text}</p></article>;
}
