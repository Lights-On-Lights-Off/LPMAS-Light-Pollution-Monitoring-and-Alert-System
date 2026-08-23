"use client";
import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export type Role = "admin" | "manager" | "technician";
export type Profile = { id: string; full_name: string | null; role: Role; email: string | null };

export function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      if (!supabase) { setLoading(false); return; }

      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { setLoading(false); return; }

      const { data, error } = await supabase
        .from("profiles")
        .select("id, full_name, role")
        .eq("id", session.user.id)
        .single();

      if (active && !error && data) {
        setProfile({ ...data, email: session.user.email ?? null });
      }
      if (active) setLoading(false);
    }

    load();

    const { data: sub } = supabase?.auth.onAuthStateChange(() => load()) ?? { data: { subscription: null } };
    return () => { active = false; sub.subscription?.unsubscribe(); };
  }, []);

  return { profile, loading };
}

// Which nav pages each role can see, in order
export const NAV_BY_ROLE: Record<Role, string[]> = {
  technician: ["Dashboard", "Sensor readings", "Incidents"],
  manager: ["Dashboard", "Sensor readings", "Incidents", "Settings"],
  admin: ["Dashboard", "Sensor readings", "Incidents", "Team & roles", "Settings"],
};