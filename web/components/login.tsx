"use client";

import { FormEvent, useState } from "react";
import { ArrowLeft, Eye, EyeOff, Leaf, LockKeyhole, Mail } from "lucide-react";
import { isConfigured, supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export function Login() {
  const router = useRouter();
  const [email, setEmail] = useState(isConfigured ? "" : "admin@flowerland.local");
  const [password, setPassword] = useState(isConfigured ? "" : "admin123");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!isConfigured) {
      if (email === "admin@flowerland.local" && password === "admin123") {
        sessionStorage.setItem("lpmas-demo-auth", "true");
        router.replace("/dashboard");
      } else {
        setMessage("Use the local demo account shown above.");
      }
      setLoading(false);
      return;
    }

    const { error } = await supabase!.auth.signInWithPassword({ email, password });
    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }
    router.replace("/dashboard");
    router.refresh();
  }

  async function resetPassword() {
    if (!isConfigured) {
      setMessage("Password reset becomes available after Supabase is connected.");
      return;
    }
    if (!email) {
      setMessage("Enter your email address first.");
      return;
    }
    const { error } = await supabase!.auth.resetPasswordForEmail(email, {
      redirectTo: `${location.origin}/login`
    });
    setMessage(error?.message ?? "Password reset email sent.");
  }

  return <main className="relative grid min-h-screen place-items-center overflow-hidden bg-leaf-900 p-5">
    <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_25%,#4ade80_0,transparent_30%),radial-gradient(circle_at_85%_80%,#fbbf24_0,transparent_22%)]" />
    <Link href="/" className="absolute left-5 top-5 z-10 flex items-center gap-2 text-sm text-emerald-100 hover:text-white">
      <ArrowLeft size={17}/> Back to home
    </Link>
    <form onSubmit={submit} className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-leaf-500 text-white"><Leaf/></span>
      <h1 className="mt-5 text-center text-2xl font-bold">Welcome to LPMAS</h1>
      <p className="mt-2 text-center text-sm text-slate-500">Sign in to access the Flowerland monitoring dashboard.</p>
      {!isConfigured && <div className="mt-6 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
        <p className="font-semibold">Local demo account</p>
        <p className="mt-1">Email: admin@flowerland.local</p>
        <p>Password: admin123</p>
      </div>}
      <label className="mt-7 block text-sm font-semibold">Email</label>
      <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 px-3">
        <Mail size={18} className="text-slate-400"/>
        <input className="w-full border-0 px-0 focus:ring-0" type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email"/>
      </div>
      <label className="mt-4 block text-sm font-semibold">Password</label>
      <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 px-3">
        <LockKeyhole size={18} className="text-slate-400"/>
        <input className="w-full border-0 px-0 focus:ring-0" type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password"/>
        <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-slate-400" aria-label="Show password">{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
      </div>
      {message && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{message}</p>}
      <button disabled={loading} className="mt-6 w-full rounded-xl bg-leaf-600 py-3 font-semibold text-white hover:bg-leaf-700 disabled:opacity-60">{loading ? "Signing in..." : "Sign in"}</button>
      <button type="button" onClick={resetPassword} className="mt-4 w-full text-sm text-leaf-600">Forgot password?</button>
    </form>
  </main>;
}

