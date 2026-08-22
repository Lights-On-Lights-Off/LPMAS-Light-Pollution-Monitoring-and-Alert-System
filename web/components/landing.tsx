"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Activity, ArrowRight, BellRing, CheckCircle2, CloudSun,
  Database, Menu, Radio, ShieldCheck, Sprout, X
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: <CloudSun />, title: "Continuous light monitoring", text: "Track BH1750FVI lux readings every 5 seconds throughout each crop cycle.", big: true },
  { icon: <Sprout />, title: "Phase-aware detection", text: "Illumination-phase range and dark-phase ceiling, evaluated automatically." },
  { icon: <BellRing />, title: "Instant alerts", text: "Staff notified the moment a reading breaches its phase." },
  { icon: <ShieldCheck />, title: "Role-based access", text: "Admins, managers, technicians — each with the access they need." },
  { icon: <Database />, title: "Full event history", text: "Every reading and incident kept for review and reporting." }
];

const steps = [
  { number: "01", title: "Measure", text: "The ESP32 and BH1750FVI send timestamped lux readings every 5 seconds." },
  { number: "02", title: "Evaluate", text: "LPMAS checks the active phase — illumination range or dark ceiling." },
  { number: "03", title: "Respond", text: "An incident opens, staff receive an alert, action gets recorded." }
];

export function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openStep, setOpenStep] = useState(0);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Image scale & fade on scroll — hero visual
    gsap.fromTo(heroImgRef.current,
      { scale: 0.85, opacity: 0.5 },
      { scale: 1, opacity: 1, duration: 1.1, ease: "power3.out" }
    );

    // Scroll pinning split — how-it-works title pins while gallery scrolls
    if (pinRef.current && galleryRef.current) {
      ScrollTrigger.create({
        trigger: galleryRef.current,
        start: "top top+=120",
        end: "bottom bottom",
        pin: pinRef.current,
        pinSpacing: false
      });
    }
  }, []);

  return <main className="w-full max-w-full overflow-x-hidden bg-ink font-body text-white antialiased">

    {/* Floating glass-pill nav */}
    <header className="sticky top-4 z-30 mx-auto max-w-6xl px-5">
      <nav className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-3">
          <img src="/Hayag-logo.png" alt="Hayag logo" className="h-9 w-9 rounded-xl object-contain" />
          <span className="font-display text-sm font-bold tracking-wide">LPMAS</span>
        </Link>
        <div className="hidden items-center gap-7 text-sm text-white/70 md:flex">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#how-it-works" className="hover:text-white">How it works</a>
          <a href="#about" className="hover:text-white">About</a>
          <Link href="/login" className="rounded-full bg-leaf-500 px-5 py-2 font-semibold text-ink hover:bg-leaf-100">
            Sign in
          </Link>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-xl p-2 md:hidden" aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>
      {menuOpen && <div className="mt-2 space-y-1 rounded-2xl border border-white/10 bg-leaf-900/95 p-4 backdrop-blur md:hidden">
        <a href="#features" onClick={() => setMenuOpen(false)} className="block py-2">Features</a>
        <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="block py-2">How it works</a>
        <a href="#about" onClick={() => setMenuOpen(false)} className="block py-2">About</a>
        <Link href="/login" className="mt-2 block rounded-xl bg-leaf-500 px-5 py-3 text-center font-semibold text-ink">Sign in</Link>
      </div>}
    </header>

    {/* Hero — artistic asymmetry */}
    <section className="relative px-5 pb-32 pt-20 md:pb-48 md:pt-28">
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_18%_20%,rgba(247,183,51,0.14),transparent_38%),radial-gradient(circle_at_82%_65%,rgba(226,137,26,0.10),transparent_42%)]" />
      <div className="relative mx-auto grid max-w-6xl items-end gap-10 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <h1 className="max-w-4xl font-display text-[clamp(2.75rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-tight">
            Every dark hour,
            <span className="mx-3 inline-block h-[0.85em] w-[1.6em] translate-y-1 rounded-full bg-cover bg-center align-middle" style={{ backgroundImage: "url(https://picsum.photos/seed/hayag-glow/300/200)", filter: "grayscale(1) contrast(1.2) opacity(0.85) sepia(1) saturate(3) hue-rotate(-10deg)" }} />
            watched over.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/60">
            LPMAS keeps every greenhouse phase — illumination and dark — inside its required light range, and tells your team the moment it drifts.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/login" className="inline-flex items-center gap-2 rounded-full bg-leaf-500 px-7 py-3.5 font-semibold text-ink transition hover:bg-leaf-100">
              Sign in to dashboard <ArrowRight size={18} />
            </Link>
            <a href="#how-it-works" className="rounded-full border border-white/20 px-7 py-3.5 font-semibold transition hover:bg-white/10">
              See how it works
            </a>
          </div>
        </div>

        <div ref={heroImgRef} className="relative">
          <div className="absolute -inset-10 rounded-full bg-leaf-500/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-4 shadow-glow backdrop-blur">
            <div className="rounded-2xl bg-leaf-900 p-5">
              <div className="flex items-center justify-between">
                <div><p className="text-xs font-semibold uppercase tracking-wider text-white/40">Greenhouse 3</p><p className="mt-1 font-bold">Illumination phase</p></div>
                <span className="rounded-full bg-leaf-500/15 px-3 py-1 text-xs font-bold text-leaf-500">Online</span>
              </div>
              <div className="mt-7 grid grid-cols-2 gap-3">
                <PreviewMetric label="Current light" value="88.4 lux" safe />
                <PreviewMetric label="Target range" value="70–100 lux" />
                <PreviewMetric label="Window" value="6:30–11 PM" />
                <PreviewMetric label="Sensors" value="3 online" safe />
              </div>
              <div className="mt-4 rounded-2xl bg-black/20 p-4">
                <div className="flex items-end gap-1.5">
                  {[22,30,24,38,31,28,35,30,26,42,29,32,25,34,27,31].map((h,i) =>
                    <span key={i} className="flex-1 rounded-t bg-leaf-500/70" style={{ height: h }} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Interest — gapless bento */}
    <section id="features" className="mx-auto max-w-6xl px-5 py-32 md:py-48">
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Everything in one system</h2>
        <p className="mt-4 leading-7 text-white/55">Crop-cycle phases, live sensor data, alerts, and incident history — one focused operations platform.</p>
      </div>
      <div className="mt-14 grid grid-flow-dense grid-cols-6 gap-4">
        {features.map((f, i) => <article key={f.title}
          className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-leaf-500/40 ${f.big ? "col-span-6 md:col-span-3 md:row-span-2" : "col-span-6 md:col-span-2"}`}>
          <span className="inline-flex rounded-2xl bg-leaf-500/10 p-3 text-leaf-500 transition duration-700 group-hover:scale-105">{f.icon}</span>
          <h3 className="mt-6 text-lg font-bold">{f.title}</h3>
          <p className="mt-2 leading-7 text-white/50">{f.text}</p>
        </article>)}
      </div>
    </section>

    {/* Desire — pinned title + scrolling gallery */}
    <section id="how-it-works" className="border-t border-white/10 px-5 py-32 md:py-48">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <div ref={pinRef} className="h-fit">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">From reading to response</h2>
          <p className="mt-4 max-w-sm leading-7 text-white/55">A transparent process that keeps staff informed without replacing human judgment.</p>
        </div>
        <div ref={galleryRef} className="space-y-3">
          {steps.map((s, i) => <button key={s.number} onClick={() => setOpenStep(i)}
            className={`block w-full rounded-2xl border p-6 text-left transition ${openStep === i ? "border-leaf-500/50 bg-leaf-500/[0.06]" : "border-white/10 bg-white/[0.02]"}`}>
            <div className="flex items-center gap-5">
              <span className={`font-display text-3xl font-black ${openStep === i ? "text-leaf-500" : "text-white/15"}`}>{s.number}</span>
              <div><h3 className="text-lg font-bold">{s.title}</h3>
                {openStep === i && <p className="mt-2 max-w-md leading-7 text-white/55">{s.text}</p>}
              </div>
            </div>
          </button>)}
        </div>
      </div>
    </section>

    {/* Action */}
    <section id="about" className="mx-auto max-w-6xl px-5 pb-32 md:pb-48">
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-leaf-900 to-ink px-8 py-14 md:px-16">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Ready to protect the next crop cycle?</h2>
            <p className="mt-4 max-w-xl leading-7 text-white/55">Start with one representative greenhouse today — ready to scale across all 18 as devices are added.</p>
          </div>
          <Link href="/dashboard" className="inline-flex items-center justify-center gap-2 rounded-full bg-leaf-500 px-7 py-3.5 font-semibold text-ink">
            Go to dashboard <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>

    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-white/40">
        <div className="flex items-center gap-2 font-display font-semibold text-white">
          <img src="/Hayag-logo.png" alt="" className="h-5 w-5 object-contain" /> LPMAS
        </div>
        <p>Light Pollution Monitoring and Alert System</p>
      </div>
    </footer>
  </main>;
}

function PreviewMetric({ label, value, safe = false }: { label: string; value: string; safe?: boolean }) {
  return <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
    <p className="text-xs text-white/40">{label}</p>
    <p className={`mt-1 font-bold ${safe ? "text-leaf-500" : "text-white"}`}>{value}</p>
  </div>;
}