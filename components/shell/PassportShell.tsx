"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { usePassport } from "@/lib/store";
import { withBase } from "@/lib/base-path";
import { InstallProvider } from "./InstallPrompt";
import { BottomNav } from "./BottomNav";
import { TopBar } from "./TopBar";

export function PassportShell({ children }: { children: React.ReactNode }) {
  const path = usePathname().replace(/\/$/, "");
  const isPublic = path === "/unete" || path === "/privacidad";
  const active = usePassport(s => s.activated);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const off = usePassport.persist.onFinishHydration(() => setReady(true));
    if (usePassport.persist.hasHydrated()) setReady(true);
    return off;
  }, []);
  useEffect(() => {
    if (ready && !active && !isPublic) {
      const via = path.startsWith("/festival/") ? "festival" : "directo";
      window.location.replace(withBase("/unete/?origen=" + via));
    }
  }, [ready, active, isPublic, path]);

  if (isPublic) return <main>{children}</main>;
  if (!ready || !active) return <main className="p-8 text-center"><a href={withBase("/unete/")}>Passport 2027</a></main>;
  return <InstallProvider>
    <TopBar />
    <main className="min-h-[100svh] pb-[calc(5rem+env(safe-area-inset-bottom))]">{children}</main>
    <BottomNav />
  </InstallProvider>;
}
