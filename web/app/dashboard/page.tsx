"use client";

import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { Dashboard } from "@/components/dashboard";
import { isConfigured, supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<Session | null | undefined>(undefined);

  useEffect(() => {
    if (!isConfigured) {
      if (sessionStorage.getItem("lpmas-demo-auth") === "true") {
        setSession(null);
      } else {
        router.replace("/login");
      }
      return;
    }

    supabase!.auth.getSession().then(({ data }) => {
      if (!data.session) router.replace("/login");
      setSession(data.session);
    });
    const { data } = supabase!.auth.onAuthStateChange((_event, next) => {
      setSession(next);
      if (!next) router.replace("/login");
    });
    return () => data.subscription.unsubscribe();
  }, [router]);

  if (session === undefined) {
    return <div className="grid min-h-screen place-items-center text-leaf-700">Checking access...</div>;
  }
  return <Dashboard />;
}
